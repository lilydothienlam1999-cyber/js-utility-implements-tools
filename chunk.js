// 배열을 정해진 크기의 작은 배열로 나눔
function chunk(arr, num) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");

  let result = [];
  for (let i = 0; i < arr.length; i = i + num) {
    result.push(arr.slice(i, i + num));
  }
  return result;
}
