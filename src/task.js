//1
// Написать функцию `wait`, которая позволит делать задержку вызова через await на
// переданное количество миллисекунд

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

async function code() {
  await wait(1000);
  console.log("success"); // Выведется через 1000 мс
}

//2
//Написать функцию, которая принимает на вход `Promise`  и задержку(в мс) и возвращает новый `Promise`,
// который разрешается с тем же значением, но через определенную задержку

function delayPromise(promise, ms) {
  return promise.then((value) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(value);
      }, ms);
    });
  });
}

const myPromise = Promise.resolve(42);
const delayedPromise = delayPromise(myPromise, 1000);
delayedPromise.then((res) => console.log(res)); // Выведется через 1000 мс

//3
function promiseAll(functions) {
  const result = [];
  let completed = 0;

  return new Promise((resolve, reject) => {
    functions.forEach((f, index) => {
      f()
        .then((value) => {
          result[index] = value;
          completed++;
          if (completed === functions.length) {
            resolve(result);
          }
        })
        .catch((err) => reject(err));
    });
  });
}

/**
 * const promise = promiseAll([() => new Promise(res => res(42))])
 * promise.then(console.log); // [42]
 */

//4
const promises = [
  Promise.resolve(1),
  Promise.reject("err"),
  Promise.resolve(3),
];

function allSettled(promises) {
  const res = promises.map((p) => {
    return p
      .then((value) => ({ status: "fulfilled", value }))
      .catch((reason) => ({
        status: "rejected",
        reason,
      }));
  });
  return Promise.all(res);
}

allSettled(promises).then((v) => console.log(v));

//5
function any(promises) {
  const errors = [];
  let count = 0;

  return new Promise((resolve, reject) => {
    promises.forEach((p, index) => {
      p.then((value) => {
        resolve(value);
      }).catch((err) => {
        errors[index] = err;
        count++;
        if (count === promises.length) {
          reject(
            new AggregateError(
              "No Promise in Promise.any was resolved",
              errors,
            ),
          );
        }
      });
    });
  });
}

//6
function race(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach((p) => {
      p.then((value) => resolve(value)).catch((err) => reject(err));
    });
  });
}

//7
export default function promisify(func) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      func(...args, function (err, value) {
        if (err) {
          reject(err);
        } else {
          resolve(value);
        }
      });
    });
  };
}
