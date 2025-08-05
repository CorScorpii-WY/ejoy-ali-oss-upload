import typescript from 'rollup-plugin-typescript2';

export default [
    {
        input: 'src/index.ts',
        plugins: [
            typescript(), // typescript 转义
        ],
        output: [
            { file: 'dist/index.esm.js', format: 'es' }
        ]
    }
];

