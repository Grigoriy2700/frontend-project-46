import parseFile from './parsers.js';

const getSortedKeys = (data1, data2) => (
    [...new Set([...Object.keys(data1), ...Object.keys(data2)])].toSorted()
);

const buildDiffLines = (data1, data2) => getSortedKeys(data1, data2).flatMap((key) => {
    if (!Object.hasOwn(data2, key)) {
        return [`  - ${key}: ${data1[key]}`];
    }
    if (!Object.hasOwn(data1, key)) {
        return [`  + ${key}: ${data2[key]}`];
    }
    if (Object.is(data1[key], data2[key])) {
        return [`    ${key}: ${data1[key]}`];
    }
    return [
        `  - ${key}: ${data1[key]}`,
        `  + ${key}: ${data2[key]}`,
    ];
});

const genDiff = (filepath1, filepath2) => {
    const data1 = parseFile(filepath1);
    const data2 = parseFile(filepath2);
    const lines = buildDiffLines(data1, data2);

    return ['{', ...lines, '}'].join('\n');
};

export default genDiff;