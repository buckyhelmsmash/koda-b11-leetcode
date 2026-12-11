/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @return {Array}
 */
var join = function (arr1, arr2) {
  const res = {};

  for (const item of arr1) {
    res[item.id] = item;
  }

  for (const item of arr2) {
    if (res[item.id]) {
      res[item.id] = { ...res[item.id], ...item };
    } else {
      res[item.id] = item;
    }
  }

  return Object.values(res);
};
