import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);

const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').replaceAll('\r\n', '\n').trim();

const expectedStylish = readFixture('expected_stylish.txt');
const expectedPlain = readFixture('expected_plain.txt');
const expectedJson = readFixture('expected_json.txt');

test.each([
    ['file1.json', 'file2.json'],
    ['file1.yml', 'file2.yaml'],
])('genDiff formats (%s, %s)', (file1, file2) => {
    const filepath1 = getFixturePath(file1);
    const filepath2 = getFixturePath(file2);

    expect(genDiff(filepath1, filepath2)).toBe(expectedStylish);
    expect(genDiff(filepath1, filepath2, 'stylish')).toBe(expectedStylish);
    expect(genDiff(filepath1, filepath2, 'plain')).toBe(expectedPlain);
    expect(genDiff(filepath1, filepath2, 'json')).toBe(expectedJson);
    expect(() => JSON.parse(genDiff(filepath1, filepath2, 'json'))).not.toThrow();
});
