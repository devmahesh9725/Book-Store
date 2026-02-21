function createCache() {
  const data = [];
  return function add(item) {
    data.push(new Array(1000000).fill(item));
    return data.length;
  };
}

const cache = createCache();
setInterval(() => cache("test"), 1000);






let total = 100;

function calculate(total) {
  if (total > 50) {
    let total = total * 2;
    return total;
  }
  return total;
}

console.log(calculate(60));