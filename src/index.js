import parseFile from './parsers.js';
import buildTree from './buildThree.js';
import format from './formatters/index.js';

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
    const data1 = parseFile(filepath1);
    const data2 = parseFile(filepath2);
    const tree = buildTree(data1, data2);

    return format(tree, formatName);
};

export default genDiff;
