// ============================================================================================= //
//                                            RELEASE                                            //
// ============================================================================================= //

import fs from 'fs';
import path from 'path';
import { execFileSync, spawnSync } from 'child_process';

/**
 * Lerna versions every package with a changed file, whatever the commit type: a `docs:` commit touching
 * `src/` would publish an empty "Version bump only" release. This script ignores the packages whose
 * commits since their last tag would not trigger a release, then runs `lerna publish` with the given args.
 * Packages depending on a released package are still bumped by Lerna, as they must be.
 */

const PACKAGES_DIR = 'packages';
const lerna = JSON.parse(fs.readFileSync('lerna.json', 'utf8'));
const { ignoreChanges = [] } = lerna.command.publish;
const { types = [] } = lerna.command.version.changelogPreset;

// Same rule as the changelog preset: listed types bump unless hidden, breaking changes always bump.
const bumpTypes = types.filter(entry => !entry.hidden && (entry.effect || 'bump') === 'bump');
const HEADER = /^(\w+)(?:\(([^)]*)\))?(!)?: /;

const git = (...args) => execFileSync('git', args, {
    encoding: 'utf8'
}).trim();

function lastTag(name) {
    try {
        return git('describe', '--tags', '--abbrev=0', '--match', `${name}@*`);
    } catch {
        return null;
    }
}

function isReleasable(message) {
    const [header] = message.split('\n');
    const match = header.match(HEADER);

    if (!match) {
        return false;
    }

    const [, type, scope, bang] = match;

    if (bang || /^BREAKING[ -]CHANGE:/m.test(message)) {
        return true;
    }

    return bumpTypes.some(entry => entry.type === type && (!entry.scope || entry.scope === scope));
}

const ignored = fs.readdirSync(PACKAGES_DIR, {
    withFileTypes: true
}).filter(entry => entry.isDirectory()).filter((entry) => {
    const dir = path.posix.join(PACKAGES_DIR, entry.name);
    const { name } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    const tag = lastTag(name);

    if (!tag) {
        return false;
    }

    const log = git('log', `${tag}..HEAD`, '--format=%B%x1e', '--', dir);
    const messages = log.split('\x1e').map(message => message.trim()).filter(Boolean);

    if (messages.length && !messages.some(isReleasable)) {
        console.log(`Skipping ${name}: no releasable commit since ${tag}.`);

        return true;
    }

    return false;
}).map(entry => `${PACKAGES_DIR}/${entry.name}/**`);

const args = [
    'publish',
    '--create-release', 'github',
    ...[...ignoreChanges, ...ignored].flatMap(pattern => ['--ignore-changes', pattern]),
    ...process.argv.slice(2)
];

const { status } = spawnSync('npx', ['lerna', ...args], {
    stdio: 'inherit',
    shell: process.platform === 'win32'
});

process.exit(status ?? 1);
