//1.
//Список `N` постов
//Написать функцию, которая использует API https://jsonplaceholder.typicode.com/,
// чтобы получит список первых N постов по урлу `/posts` и вывести их в консоль

function getPosts(n) {
    return fetch(`https://jsonplaceholder.typicode.com/todos`)
        .then(res => res.json())
        .then(posts => posts.slice(0, n));
}

getPosts(10).then(console.log);

//2
//Написать функцию, которая использует API https://jsonplaceholder.typicode.com/, чтобы получит список
// первых N постов по урлу `/posts` , также их комментарии по урлу `/comments` и вывести их в виде объектов
// со следующей структурой:
// {
// userId:	1
// id:	1
// title:	"sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
// body:	"quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
// // вот тут новое поле добавляется
// comments: [] // тут список комментов
// }


function getPostsWithComments(n) {
    const postsPromise = fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(data => data.slice(0, n));

    const commentsPromise = fetch('https://jsonplaceholder.typicode.com/comments')
        .then(res => res.json())

    return Promise.all([postsPromise, commentsPromise]).then(([postsData, commentsData]) => {
        return postsData.map(post => {
            const comments = commentsData.filter(comment => post.id === comment.postId);
            return {...post, comments};
        })
    });
}

getPostsWithComments(10).then(console.log);


//3
//Список постов с комментами и юзерами
// На основе предыдущих заданий добавить к объекту поста объект user’а из `/users`
// {
// userId	1
// id	1
// title	"sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
// body	"quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
// // вот тут новое поле добавляется
// comments: [] // тут список комментов
// user: {} // тут объект с информацией о юзере
// }

function getFullPosts(n) {
    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/`)
        .then(res => res.json());
    return Promise.all([getPostsWithComments(10), userPromise]).then(([postsData, usersData]) => {
        return postsData.map((post) => {
            const user = usersData.find((user) => user.id === post.userId);
            return {...post, user};
        })
    })
}

getFullPosts(10).then(console.log);


//4
//Есть АПИ для поиска фильмов https://swapi.dev/, с помощью него можно получить список фильмов по
// названию, сходив по `/api/films/?search={title}`
//По этому урлу можно получить объект, в котором будет массив `characters`, это массив с урлами на персонажей.
//Если сходить по каждому урлу, можно получить персонажа фильма (в виде JSON объекта)
//Задача: вывести в консоль список первых 10-ти персонажей фильма, в виде объектов


function getCharacters(filmTitle) {
    return fetch(`https://swapi.dev/api/films/?search=${filmTitle}`)
        .then(res => res.json())
        .then(data => data.results[0].characters.slice(0, 10))
        .then(urls => Promise.all(urls.map((url) => fetch(url))))
        .then(res => Promise.all(res.map((r) => (r.json()))))
}

getCharacters("A New Hope").then(characters => console.log(characters));


//5
//В предыдущем задании выводился список персонажей. Если заметить, то у персонажей есть поля `name` и `homeworld`
//`homeworld` это также урл, по которому можно получить подробности о планете персонажа
// Задача: собрать у первых 10-ти персонажей их планеты и вывести список уникальных планет,
//а также какой персонаж к какой планете относится

//a
function getUniquePlanets(filmTitle) {
    return getCharacters("A New Hope")
        .then(characters => Promise.all(characters.map((character) => fetch(character.homeworld))))
        .then(res => Promise.all(res.map((r) => r.json())))
}

//b
function getUniquePlanets(filmTitle) {
    return getCharacters("A New Hope")
        .then(characters => Promise.all(characters.map(character => fetch(character.homeworld)
            .then(res => res.json())
            .then(planet => ({
                name: character.name, planet: planet.name
            })))));
}
