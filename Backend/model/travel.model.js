
function getConfig() {
  return new Promise((resolve, reject) => {
    resolve({ port: 3000 });
    reject("Failed");
  });
}

getConfig().then(config => {
  console.log(config.port.toFixed());
});


let balance = 100;

async function withdraw(amount) {
  if (balance >= amount) {
    await new Promise(r => setTimeout(r, 100));
    balance -= amount;
  }
}

withdraw(80);
withdraw(80);

setTimeout(() => console.log(balance), 200);