function halvesAreAlike(str: string): boolean {
  str = str.toLowerCase();
  let left = 0;
  let right = 0;
  for (let i = 0; i < str.length / 2; i++) {
    if (
      str[i] === "a" ||
      str[i] === "e" ||
      str[i] === "i" ||
      str[i] === "o" ||
      str[i] === "u"
    ) {
      left += 1;
    }
  }
  for (let j = str.length / 2; j < str.length; j++) {
    if (
      str[j] === "a" ||
      str[j] === "e" ||
      str[j] === "i" ||
      str[j] === "o" ||
      str[j] === "u"
    ) {
      right += 1;
    }
  }
  return left === right;
};