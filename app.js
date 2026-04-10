function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  delayedPromise("A", 1000),
  delayedPromise("B", 2000),
  delayedPromise("C", 1500),
  delayedPromise("D", 3000),
  delayedPromise("E", 500)
];

Promise.all(promises)
  .then((results) => {
    console.log("results:", results);
  })
  .catch((error) => {
    console.error("error:", error);
  });


function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000; // 1000–5000 мс

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const racePromises = [
  randomDelay("A"),
  randomDelay("B"),
  randomDelay("C"),
  randomDelay("D"),
  randomDelay("E")
];

Promise.race(racePromises)
  .then((fastest) => {
    console.log("fastest:", fastest);
  })
  .catch((error) => {
    console.error("error:", error);
  });