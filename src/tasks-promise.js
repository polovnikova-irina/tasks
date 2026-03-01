//1
//Сумма с задержкой (колбэк)
//Реализовать функцию `delayedAdd(a, b, delay, callback)`, которая через `delay` мс вызывает колбэк с суммой
function delayedAdd(a, b, delay, callback) {
    setTimeout(() => {
     if (typeof a !== "number" || typeof b !== "number") {
         return callback(new Error("error"));
     } else {
         const sum = a + b;
         return callback(null, sum);
     }
    }, delay);
}

delayedAdd(2, 3, 50, (err, sum) => {
    if (err) return console.error(err);
      console.log('sum =', sum); // 5
    });


//2
//Обработка ошибок в колбэках
//функция `readConfig(path, callback)` должна возвращать ошибку, если путь не строка, или объект `{path}` через задержку.

function readConfig(path, callback) {
    setTimeout(() => {
        if (typeof path !== "string" ) {
            return callback(new Error("error"));
        } else {
            return callback(null, { path });
        }
    }, 1000)
}

readConfig('/etc/app.json', (err, cfg) => console.log(err ? err.message : cfg)); // {path: '/etc/app.json }
readConfig(42, (err) => console.log(err)); // Error


//3
//Промисифицированная сумма
//реализовать `addAsync(a, b, delay)`, возвращающий промис с суммой.

function addAsync(a, b, delay = 50) {
      return new Promise((resolve, reject) => {
          setTimeout(() => {
              resolve(a + b);
          }, delay)
  })
}


//4
//Написать функцию `wait`, которая позволит делать задержку вызова через await на переданное количество миллисекунд
    function wait(delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve();
        }, delay)
    })
    }

    async function code() {
    	await wait(1000);
    	console.log('success') // Выведется через 1000 мс
    }

//5
//Получить комментарий первого поста
//ниже есть функции `getUser`, `getPosts`, `getFirstPostComments`, они возвращают промисы.
//Нужно соединить их цепочкой и получить комментарии первого поста.

    const delay = ms => new Promise(r => setTimeout(r, ms));

    const getUser = id => delay(20).then(() => ({ id, name: 'Alice' }));
    const getPosts = uid => delay(20).then(() => [{ id: 1, userId: uid }, { id: 2, userId: uid }]);
    const getFirstPostComments = pid => delay(20).then(() => [{ id: 11, postId: pid }]);

    getUser(1)
        .then(user => getPosts(user.id))
        .then(posts => getFirstPostComments(posts[0].id))
        .then(comment => comment)


//6
//implement `Promise.allSettled()

/**
 * @param {Array<any>} promises - notice that input might contains non-promises
 * @return {Promise<Array<{status: 'fulfilled', value: any} | {status: 'rejected', reason: any}>>}
 */
function allSettled(promises) {
    const res = promises.map(item => Promise.resolve(item)
        .then((value) => ({ status: 'fulfilled', value }))
        .catch((reason) => ({ status: 'rejected', reason })));
return Promise.all(res);
}



