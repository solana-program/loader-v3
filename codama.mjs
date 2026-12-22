import { execSync } from 'node:child_process';

const nightly = execSync('make --no-print-directory rust-toolchain-nightly').toString().trim();

export default {
    idl: 'idl.json',
    before: [
        {
            from: 'codama#updateProgramsVisitor',
            args: [
                {
                    solanaLoaderV3Program: {
                        name: 'loaderV3',
                        publicKey: 'BPFLoaderUpgradeab1e11111111111111111111111',
                    },
                },
            ],
        },
    ],
    scripts: {
        js: {
            from: '@codama/renderers-js',
            args: [
                'clients/js',
                {
                    kitImportStrategy: 'rootOnly',
                    syncPackageJson: true,
                    prettierOptions: {
                        arrowParens: 'avoid',
                        printWidth: 120,
                        singleQuote: true,
                        tabWidth: 4,
                        trailingComma: 'all',
                    },
                },
            ],
        },
        rust: {
            from: '@codama/renderers-rust',
            args: [
                'clients/rust',
                {
                    anchorTraits: false,
                    formatCode: true,
                    toolchain: `+${nightly}`,
                },
            ],
        },
    },
};
