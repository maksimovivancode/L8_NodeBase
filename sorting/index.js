function sortStrings(strings) {
  return [...strings].sort((a, b) => {
    const first = a.replace(/\s/g, ''); // \s пробельный символ, g - глобальный поиск всех совпадений
    const second = b.replace(/\s/g, '');

    return first.localeCompare(second);
  });
}

module.exports = { sortStrings };
