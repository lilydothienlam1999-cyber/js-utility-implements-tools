function debounce(func, wait) {
  if (typeof func !== "function") throw new TypeError("Expected a function");

  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}
