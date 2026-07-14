// self-check：node src/lib/reverse.check.mjs
import assert from 'node:assert/strict';
import { reverseText } from './reverse.mjs';

assert.equal(reverseText('四是四十是十'), '十是十四是四'); // CJK 字元反轉
assert.equal(reverseText('She sells seashells'), 'seashells sells She'); // 英文詞反轉
assert.equal(reverseText('ピンポン'), 'ンポンピ'); // 假名字元反轉
console.log('reverse.mjs self-check passed');
