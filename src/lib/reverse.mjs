/**
 * 倒過來：字串含空白時以「詞」為單位反轉（英文如 "She sells seashells" → "seashells sells She"），
 * 否則以字元（碼位）反轉（CJK／日／韓，如 "四是四十是十" → "十是十四是四"）。
 * 只在 build 時對句庫例句預算一次，結果內嵌進頁面。
 * @param {string} s
 * @returns {string}
 */
export function reverseText(s) {
  return s.includes(' ')
    ? s.split(' ').reverse().join(' ')
    : [...s].reverse().join('');
}
