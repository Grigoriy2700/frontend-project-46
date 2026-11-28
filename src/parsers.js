import fs from 'node:fs';
import path from 'node:path';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);

const parseFile = (filepath) => {
    const fullPath = getFullPath(filepath);
    const content = fs.readFileSync(fullPath, 'utf-8');
    return JSON.parse(content);
};

export default parseFile;