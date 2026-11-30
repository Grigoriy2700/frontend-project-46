import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';

const parsers = Object.freeze({
    '.json': JSON.parse,
    '.yml': load,
    '.yaml': load,
});

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);

const getFormat = (filepath) => path.extname(filepath).toLowerCase();

const parseContent = (content, format) => {
    const parse = parsers[format];
    if (!parse) {
        throw new Error(`Unsupported file format: ${format}`);
    }
    return parse(content) ?? {};
};

const parseFile = (filepath) => {
    const fullPath = getFullPath(filepath);
    const format = getFormat(filepath);
    const content = fs.readFileSync(fullPath, 'utf-8');
    return parseContent(content, format);
};

export default parseFile;