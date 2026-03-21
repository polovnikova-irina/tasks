//Написать функцию, которая использует API https://jsonplaceholder.typicode.com/,
// чтобы получит список первых N постов по урлу /posts и вывести их в консоль

async function getPosts(n) {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const res = await data.json();
  return res.slice(0, n);
}

getPosts(10).then(console.log);

//2
// Написать функцию, которая использует API https://jsonplaceholder.typicode.com/, чтобы
// получит список первых N постов по урлу `/posts` , а также их комментарии по урлу `/comments` и
// вывести их в виде объектов со следующей структурой:
// {
// userId:	1
// id:	1
// title:	"sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
// body:	"quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
// // вот тут новое поле добавляется
// comments: [] // тут список комментов
// }

async function getComments() {
  const data = await fetch("https://jsonplaceholder.typicode.com/comments");
  return await data.json();
}

function getPostWithComments() {
  return Promise.all([getPosts(10), getComments()]).then(
    ([posts, comments]) => {
      return posts.map((post) => {
        const postComments = comments.filter((c) => c.postId === post.id);
        return { ...post, comments: postComments };
      });
    },
  );
}

getPostWithComments().then(console.log);

//3
//На основе предыдущих заданий добавить к объекту поста объект user’а из `/users`
// {
// userId	1
// id	1
// title	"sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
// body	"quia et suscipit\nsuscipit recusandae consequuntur expedita"
// // вот тут новое поле добавляется
// comments: [] // тут список комментов
// user: {} // тут объект с информацией о юзере
// }

async function getUser() {
  const data = await fetch("https://jsonplaceholder.typicode.com/users");
  return await data.json();
}

function getFullPosts() {
  return Promise.all([getPostWithComments(), getUser()]).then(
    ([posts, users]) => {
      return posts.map((post) => {
        const user = users.find((user) => post.userId === user.id);
        return { ...post, user };
      });
    },
  );
}

getFullPosts().then(console.log);

// 4
// Есть `URL`, по которому можно получить список альбомов: `https://jsonplaceholder.typicode.com/albums`
// Один альбом выглядит так:
// {
// 		userId: 7,
// 		id: 68,
// 		title: "qui quasi nihil aut voluptatum sit dolore minima"
// }
// Альбомы связаны с юзерами по `userId` в альбоме. Юзера можно получить
// по `URL` `ç
//
// Что нужно сделать:
//  1. Найди все альбомы, у которых длина `title` < 42
// 2. Получи всех юзеров таких альбомов по их `userId`
// Получать юзеров в пункте 2 нужно отдельно, используя `Promise.all`

async function getAlbums() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/albums");
    const data = await res.json();
    return data.filter((album) => album.title.length < 42);
  } catch (error) {
    console.error(error);
  }
}

function getUserIds(albums) {
  const userIds = albums.map((album) => album.userId);
  return [...new Set(userIds)];
}

async function getUsers() {
  try {
    const albums = await getAlbums();

    const userIds = getUserIds(albums);
    const res = userIds.map((id) =>
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
    );
    const responses = await Promise.all(res);
    const jsonPromises = responses.map((p) => p.json());
    const users = await Promise.all(jsonPromises);
    return users;
  } catch (error) {
    console.error(error);
  }
}

getUsers().then(console.log);

// 5
// Есть `URL`, по которому можно получить список todo’шек: `https://jsonplaceholder.typicode.com/todos`
// Одна тудушка выглядит так:
// {
// 		userId: 7,
// 		id: 68,
// 		title: "qui quasi nihil aut voluptatum sit dolore minima",
// 		completed: false
// }
// Тудушки связаны с юзерами по `userId` в тудушке. Юзера можно получить по `URL`
// https://jsonplaceholder.typicode.com/albums/users
// Что нужно сделать:
//   1. Найди все тудушки, у которых длина `completed === false`
// 2. Получи всех юзеров таких альбомов по их `userId`
// Получать юзеров в пункте 2 нужно отдельно, используя `Promise.all`

async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  return data.filter((item) => item.completed === false);
}

function getUserIds(todos) {
  const userIds = todos.map((item) => item.userId);
  return [...new Set(userIds)];
}

async function getUsers() {
  const todoes = await getTodos();
  const userId = getUserIds(todoes);

  const res = userId.map((id) =>
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
  );
  const responses = await Promise.all(res);
  const promisesJson = responses.map((r) => r.json());
  const data = await Promise.all(promisesJson);
  return data;
}

getUsers().then(console.log);

//6
//Есть АПИ для поиска фильмов https://swapi.dev/, с помощью него можно получить список
// фильмов по названию, сходив по `/api/films/?search={title}`
// По этому урлу можно получить объект, в котором будет массив `characters`, это массив с урлами на персонажей.
// Если сходить по каждому урлу, можно получить персонажа фильма (в виде JSON объекта)
// Задача: вывести в консоль список первых 10-ти персонажей фильма, в виде объектов

async function getfilms(filmTitle) {
  try {
    const res = await fetch(`https://swapi.dev/api/films/?search=${filmTitle}`);
    return await res.json();
  } catch (e) {
    console.error(e);
  }
}

async function getCharacters() {
  const filmData = await getfilms("A New Hope");
  const characters = filmData.results[0].characters.slice(0, 10);

  const requests = characters.map((url) => fetch(url));
  const responses = await Promise.allSettled(requests);
  console.log(responses);
  const successfulResults = responses.filter((r) => r.status === "fulfilled");

  const jsonPromises = successfulResults.map((r) => r.value.json());
  return Promise.all(jsonPromises);
}
//
// getCharacters().then(console.log);

//7
//В предыдущем задании выводился список персонажей. Если заметить, то у персонажей есть поля `name` и `homeworld`
//`homeworld` это также урл, по которому можно получить подробности о планете персонажа
// Задача: собрать у первых 10-ти персонажей их планеты и вывести список уникальных планет,
// а также какой персонаж к какой планете относится
// Используй Promise.allSettled, чтобы делать параллельные запросы

async function getPlanets() {
  const characters = await getCharacters();

  const requests = characters.map(async (c) => {
    const planetRes = await fetch(c.homeworld);
    const planetData = await planetRes.json();

    return {
      character: c.name,
      planet: planetData.name,
    };
  });

  const results = await Promise.allSettled(requests);

  const successfulResults = results.filter((r) => r.status === "fulfilled");
  return successfulResults.map((r) => r.value);
}

async function getUniquePlanets() {
  const charactersWithPlanets = await getPlanets();
  return new Set(charactersWithPlanets.map((item) => item.planet));
}

getPlanets().then(console.log);

getUniquePlanets().then(console.log);
