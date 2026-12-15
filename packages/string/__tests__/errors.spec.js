// ============================================================================================= //
//                                            ERRORS                                             //
// ============================================================================================= //

import { fileURLToPath } from 'url';
import { compileString } from 'sass';

const compile = (scss) => compileString(`@use "index" as string;\n${scss}`, {
    loadPaths: [
        fileURLToPath(new URL('..', import.meta.url)),
        'node_modules'
    ]
});

describe('errors', () => {
    describe('to-number()', () => {
        it('Should throw on a non-digit character.', () => {
            expect(() => compile('.test { width: string.to-number("1a"); }'))
                .toThrow('Invalid character `a` in `1a`. Choose a string made of digits only instead.');
        });

        it('Should throw on an empty string.', () => {
            expect(() => compile('.test { width: string.to-number(""); }'))
                .toThrow('Invalid empty string. Choose a string made of digits only instead.');
        });
    });
});
