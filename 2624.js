Array.prototype.snail = function (rowsCount, colsCount) {
  const nums = this;

  if (rowsCount * colsCount !== nums.length) {
    return [];
  }

  let result = Array.from({ length: rowsCount }, () =>
    Array(colsCount).fill(0),
  );

  let index = 0;

  for (let col = 0; col < colsCount; col++) {
    if (col % 2 === 0) {
      // Top to bottom
      for (let row = 0; row < rowsCount; row++) {
        result[row][col] = nums[index++];
      }
    } else {
      // Bottom to top
      for (let row = rowsCount - 1; row >= 0; row--) {
        result[row][col] = nums[index++];
      }
    }
  }

  return result;
};
