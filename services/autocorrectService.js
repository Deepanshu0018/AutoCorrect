const levenshtein = require("fast-levenshtein");
const wordList = require("word-list-json");

function autocorrectWord(word) {
  word = word.toLowerCase();

  let bestMatch = word;
  let minDistance = 2;

  for (let i = 0; i < wordList.length; i++) {
    const dictWord = wordList[i];

    if (Math.abs(dictWord.length - word.length) > 2) continue;

    const distance = levenshtein.get(word, dictWord);

    if (distance < minDistance) {
      minDistance = distance;
      bestMatch = dictWord;
    }

    if (minDistance === 0) break;
  }

  return bestMatch;
}

function autocorrectSentence(sentence) {
  return sentence
    .split(" ")
    .map((word) => autocorrectWord(word))
    .join(" ");
}

module.exports = { autocorrectSentence };
