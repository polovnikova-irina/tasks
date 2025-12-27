//Циклы, массивы и объекты


//1.
// Подсчёт чётных и нечётных
// Условие: Напиши countEvenOdd(nums), которая вернёт объект { even, odd } с количеством чётных и нечётных чисел.
// Ожидаемый результат: const expected = { even: 3, odd: 3 };

// Вход:
// const nums = [1, 2, 3, 4, 5, 6];

function countEvenOdd(array) {
    let evenCount = 0;
    let oddCount= 0;

    for (let i =0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            evenCount ++;
        } else {
            oddCount ++;
        }
    }
    return { even: evenCount, odd:  oddCount };
}

// Вызов:
// const result = countEvenOdd(nums);


//2.
//Условие: Напиши `minMax(nums)`, которая вернёт объект `{ min, max }`.
//Если массив пуст — верни`{ min: null, max: null }`.

//Вход:
const nums = [10, -3, 7, 0];

function minMax(arr) {
    if (arr.length === 0) return { min: null, max: null };
    let min = arr[0];
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] <= min) {
            min = arr[i];
        }

        if (arr[i] >= max) {
            max = arr[i];
        }
    }
    return {min, max}
}

// Вызов:
// const result = minMax(nums);
// console.log(result);

//const expected = { min: -3, max: 10 };


//3
//Условие: Напиши `wordFreq(words)`, которая вернёт объект частот: `{ слово: количество }`. Регистр учитывается.

// Вход:
// const words = ['кот', 'пёс', 'кот', 'кот', 'пёс'];

function wordFreq(arr)  {
    const res = {};

    for (let i = 0; i < arr.length; i++) {
        const word = arr[i];
        if (res[word]) {
            res[word ] = res[word] +1;
        } else {
            res[word] = 1;
        }
    }
    return res ;
}

// Вызов:
// const result = wordFreq(words);
//
// console.log(result);

// Ожидаемый результат:
//const expected = { 'кот': 3, 'пёс': 2 };


//4
// Условие: Напиши `filterRange(nums, min, max)`, которая вернёт новый массив чисел из диапазона
// `[min, max]` включительно.

// Вход:
const nums = [5, 1, 9, 3, 7];
const min = 3;
const max = 7;

function filterRange (arr, min, max) {
    const res = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= min && arr[i] <= max) {
            res.push(arr[i]);
        }
    }
    return res;
}

// Вызов:
// const result = filterRange(nums, min, max);
//
// console.log(result )

// Ожидаемый результат:
// const expected = [5, 3, 7];


//5
//Условие: Напиши `sumByKey(items, key)`, которая просуммирует числовые значения по `key`.
// Отсутствующие/нечисловые — игнорировать.

// Вход:
//const items = [
//    { price: 100 },
//    { cost: 50 },
//    { price: 70 },
//    { price: 'NaN' }
//];
//const key = 'price';

function sumByKey(arr, key) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        const item= arr[i];
        if (item[key] && typeof item[key] === "number" && !Number.isNaN(item[key])) {
            sum +=  item[key];
        }
    }
    return sum;
}

// Вызов:
//const result = sumByKey(items, key);

//console.log(result);

// Ожидаемый результат:
//const expected = 170;


//6
//Условие: Напиши `manualReverse(arr)`, которая вернёт новый массив в обратном порядке, используя циклы/итерации

// Вход:
//const arr = [1, 2, 3, 4];

function  manualReverse(arr) {
    const res = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        res.push(arr[i]);
    }
    return res;
}

// Вызов:
//const result = manualReverse(arr);

//console.log(result);

// Ожидаемый результат:
//const expected = [4, 3, 2, 1];


//7
//Условие: Напиши `findByCriteria(items, criteria)`, где `criteria` — объект вида `{ key: value }`.
//Верни первый объект, который удовлетворяет всем парам ключ-значение (строгое равенство). Если не найден — `null`.

// Вход:
// const items = [
//     { name: 'A', type: 'tool', active: true },
//     { name: 'B', type: 'tool', active: false },
//     { name: 'C', type: 'part', active: true }
// ];
//const criteria = { type: 'tool', active: true };

function findByCriteria(arr, criteria) {
    for (let i = 0; i < arr.length; i++) {
        let isMatch = true;
        const itemValue = arr[i];
        for (const key in criteria) {
            const criteriaValue = criteria[key];
            if (itemValue[key] !== criteriaValue) {
                isMatch = false;
                break;
            }
        }
        if(isMatch) {
            return  itemValue;
        }
    }
    return null;
}

// Вызов:
// const result = findByCriteria(items, criteria);

// console.log(result);

// Ожидаемый результат:
//const expected = { name: 'A', type: 'tool', active: true };


//8
//Условие: Напиши `groupBy(items, key)`, которая вернёт объект `{ [keyValue]: item[] }`.

// Вход:
// const items = [
//     { city: 'Moscow', name: 'Иван' },
//     { city: 'SPb',    name: 'Оля' },
//     { city: 'Moscow', name: 'Анна' }
// ];
// const key = 'city';

function groupBy(arr, key) {
    const res = {};
    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        const itemKey = item[key];
        if (!res[itemKey]) {
            res[itemKey] = [];
        }
        res[itemKey].push(item)
    }
    return res;
}

// Вызов:
// const result = groupBy(items, key);
//
// console.log(result);

// Ожидаемый результат:
// const expected = {
//   Moscow: [{ city: 'Moscow', name: 'Иван' }, { city: 'Moscow', name: 'Анна' }],
//   SPb:    [{ city: 'SPb',    name: 'Оля' }]
// };


//9
// Условие:  Напиши `isPalindrome(chars)`, которая проверит, является ли массив символов
//палиндромом (одинаково читается слева направо и справа налево).

// const chars = ['т', 'о', 'п', 'о', 'т'];

function isPalindrome(arr) {
    for (let i = 0; i < arr.length/2; i++) {
        let leftItem = arr[i];
        let rightItem = arr[arr.length - 1 - i];
        if (leftItem !== rightItem) {
            return false;
        }
    }
    return true;
}

// Вызов:
// const result = isPalindrome(chars);
//
// console.log(result)

// Ожидаемый результат:
// const expected = true;


//10
// Условие: Напиши `compactObject(obj)`,
// которая вернёт новый объект без свойств
// со значениями `null`, `undefined`, `''` (пустая строка).
// Другие «ложные» значения (0, false) — оставлять.

// Вход:
// const obj = { a: 0, b: '', c: null, d: 'ok', e: undefined, f: false };

function compactObject(object) {
    const res = {};
    for (let key in object) {
        const item = object[key];
        if (item !== null && item !== undefined && item !== "") {
            res[key] = item;
        }
    }
    return res;
}

// Вызов:
// const result = compactObject(obj);
//
// console.log(result)

// Ожидаемый результат:
// const expected = { a: 0, d: 'ok', f: false };

//11
// Условие: Напиши `intersection(arr1, arr2)`,
// которая вернёт массив элементов, встречающихся в
// обоих массивах, без дублей.


// Вход:
// const arr1 = [1, 2, 3, 4];
// const arr2 = [3, 4, 4, 5, 6];

function intersection(arr1, arr2) {
    const res = [];
    for (let i =0; i < arr1.length; i++) {
        const item = arr1[i];
        if (arr2.includes(item) && !res.includes(item)) {
            res.push(item);
        }
    }
    return res;
}
// Вызов:
// const result = intersection(arr1, arr2);
// console.log(result);

// Ожидаемый результат:
// const expected = [3, 4];


//12
//Условие: Напиши `letterFrequency(strings)`, которая вернёт объект частот для всех букв (регистр игнорировать).

// Вход:
// const strings = ['Hello', 'World'];

function letterFrequency(strings) {
    const res = {};
    for (let i = 0; i < strings.length; i++) {
        const string = strings[i].toLowerCase();
        for (let j = 0; j < string.length; j++) {
            const item = string[j];
            if (!res[item]) {
                res[item] = 1;
            } else {
                res[item] += 1;
            }
        }
    }

    return res;
}

// Вызов:
// const result = letterFrequency(strings);
// console.log(result);

// Ожидаемый результат:
// const expected = { h: 1, e: 1, l: 3, o: 2, w: 1, r: 1, d: 1 };


//13
//Условие Напиши `sumMatchingKeys(obj1, obj2)`,которая сложит значения по совпадающим ключам, остальные ключи просто
// перенесёт.

// Вход:
// const obj1 = { a: 2, b: 3, c: 4 };
// const obj2 = { b: 5, c: 1, d: 7 };

function sumMatchingKeys(obj1, obj2) {
    const res = {...obj2};
    for (const key in obj1) {
        const item = obj1[key];
        if (key in res) {
            res[key] += item;
        } else {
            res[key] = item;
        }
    }
    return res;
}

// Вызов:
// const result = sumMatchingKeys(obj1, obj2);
// console.log(result);

// Ожидаемый результат:
// const expected = { a: 2, b: 8, c: 5, d: 7 };


//14
// Условие: Напиши `removeAll(arr, value)`, которая вернёт новый массив без всех элементов, равных `value`

// Вход:
// const arr = [1, 2, 3, 2, 4, 2];
// const value = 2;

function removeAll(arr, value) {
    const res = [];
    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        if (item !== value) {
            res.push(item);
        }
    }
    return res;
}

// Вызов:
// const result = removeAll(arr, value);
//
// console.log (result)

// Ожидаемый результат:
// const expected = [1, 3, 4];


//15
//Условие: Напиши `chunkArray(arr, size)`, которая разобьёт массив на массив подмассивов длины `size`
//(последний может быть короче).

// Вход:
// const arr = [1, 2, 3, 4, 5];
// const size = 2;

function chunkArray(arr, size) {
    const res = [];
    let array = [];
    for (let i = 0; i < arr.length; i++) {
        array.push(arr[i])
        if (array.length === size || i === arr.length - 1) {
            res.push(array);
            array = [];
        }
    }

    return res;
}

// Вызов:
// const result = chunkArray(arr, size);
// console.log(result);

// Ожидаемый результат:
// const expected = [[1, 2], [3, 4], [5]];


//16
//Условие: Напиши `invertObject(obj)`, которая вернёт новый объект,
//где ключи и значения поменяны местами
//(значения уникальны и строки/числа).

// Вход:
const obj = { a: 'x', b: 'y', c: 'z' };

function invertObject(obj) {
    const res = {};
    for (const key in obj) {
        const item = obj[key];
        res[item] = key;
    }
    return res;
}

// Вызов:
// const result = invertObject(obj);
// console.log(result);

// Ожидаемый результат:
// const expected = { x: 'a', y: 'b', z: 'c' };


//17
//Условие: Напиши `indexPositions(arr)`,
//которая вернёт объект, где ключ — элемент массива,
//а значение — массив индексов, на которых он встречается.

// Вход:
// const arr = ['a', 'b', 'a', 'c', 'b', 'a'];

function indexPositions(arr) {
    const res = {};
    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        if (!(item in res)) {
            res[item] = [];
        }
        res[item].push(i);
    }
    return res;
}

// Вызов:
// const result = indexPositions(arr);
// console.log(result);

// Ожидаемый результат:
// const expected = { a: [0, 2, 5], b: [1, 4], c: [3] };




//Практика по методам массивов

//1
// Напиши функцию `analyzeBookSales(booksArray)`для расчета следующего показателя: - Общая выручка** за день.

//Входные данные
// const books = [
//     { title: "1984", category: "dystopia", price: 350 },
//     { title: "Brave New World", category: "dystopia", price: 400 },
//     { title: "The Great Gatsby", category: "classic", price: 300 },
//     { title: "Dune", category: "sci-fi", price: 450 },
//     { title: "Fahrenheit 451", category: "dystopia", price: 380 },
//     { title: "To Kill a Mockingbird", category: "classic", price: 320 },
//     { title: "Foundation", category: "sci-fi", price: 420 },
// ];

function analyzeBookSale(booksArray) {
    return booksArray.reduce((acc, book) => acc + book.price, 0);
}

// const result = analyzeBookSale(books);
// console.log(result)

//Выходные данные
//Число с суммой стомости всех проданных книг


//2
//Напиши функцию `analyzeBookSales(booksArray)` для расчета следующего показателя: - Количество проданных книг
// по каждой категории.

//Входные данные
// const books = [
//     { title: "1984", category: "dystopia", price: 350 },
//     { title: "Brave New World", category: "dystopia", price: 400 },
//     { title: "The Great Gatsby", category: "classic", price: 300 },
//     { title: "Dune", category: "sci-fi", price: 450 },
//     { title: "Fahrenheit 451", category: "dystopia", price: 380 },
//     { title: "To Kill a Mockingbird", category: "classic", price: 320 },
//     { title: "Foundation", category: "sci-fi", price: 420 },
// ];

function analyzeBookSales(booksArray) {
    const arr = [];

    const countCategories = booksArray.reduce((acc, book) => {
        const category = book.category;
        if (!(category in acc)) {
            acc[category] = 1;
        } else {
            acc[category] += 1;
        }

        return acc;
    }, {})

    for (let category in countCategories) {
        arr.push({
            category,
            count: countCategories[category]
        })
    }
    return arr;
}

// const result = analyzeBookSales(books);
// console.log(result)

//Выходные данные
// Массив с каждой категорией и количеством продаж
//[{category: "dystopia", count: 3}, ...]


//3
//Напиши функцию `analyzeBookSales(booksArray)` для расчета, следующего показателя: - Самая дорогая книга и ее название.

//Входные данные

// const books = [
//     { title: "1984", category: "dystopia", price: 350 },
//     { title: "Brave New World", category: "dystopia", price: 400 },
//     { title: "The Great Gatsby", category: "classic", price: 300 },
//     { title: "Dune", category: "sci-fi", price: 450 },
//     { title: "Fahrenheit 451", category: "dystopia", price: 380 },
//     { title: "To Kill a Mockingbird", category: "classic", price: 320 },
//     { title: "Foundation", category: "sci-fi", price: 420 },
// ];

function analyzeBook(booksArray) {
    const maxPriceBook = booksArray.reduce((acc, book) => {
        return acc.price > book.price ? acc : book;
    }, booksArray[0])

    return { title: maxPriceBook.title, price: maxPriceBook.price }
}

// const result = analyzeBook(books);
// console.log(result)

//Выходные данные
// Объект с названием книги и ценой
// {
//    title: "",
//    price: 0
//  }


//4
//Условие: дан массив объектов с именем и возрастом.
//Нужно оставить только тех, кому 18 лет и больше.

// Вход:
const people = [
    { name: 'Анна', age: 17 },
    { name: 'Иван', age: 18 },
    { name: 'Оля', age: 22 }
];

const res = people.filter(person => person.age >= 18);

// console.log(res);

// Выход:
// const result = [
//   { name: 'Иван', age: 18 },
//   { name: 'Оля', age: 22 }
// ];


//5
//Условие: дан массив массивов.
//Нужно оставить только те, длина которых больше 2.

// Вход:
const arrays = [[1], [2, 3], [4, 5, 6], [], [7, 8]];

function res(arrays) {
    return arrays.filter(array => array.length > 2)
}

// const result = res(arrays);
// console.log(result)

// Выход:
// const result = [[2, 3], [4, 5, 6], [7, 8]];


//6
//Условие: дан массив объектов типа `Date`.
//Нужно вернуть массив строк в формате `дд.мм.гггг`.

// Вход:
// const dates = [
//     new Date('2025-03-15'),
//     new Date('2025-12-01')
// ];

function dateArray(dates) {
    const datesString = dates.map(date => {

        const day = date.getDate();
        const month  = date.getMonth() + 1;
        const year = date.getFullYear();

        const monthRes =  month < 10 ? `0${month}` : String(month);
        const dayRes =  day < 10 ? `0${day}` : String(day);

        const dateRes = `${dayRes}.${monthRes}.${year}`

        return dateRes;
    });
    return datesString;
}

// const result = dateArray(dates);
// console.log(result);

// Выход:
//const result = ['15.03.2025', '01.12.2025'];


//7
// Вход:
const arrays = [
    [1, 2],
    [3, 4, 5],
    [7]
];

// Выход:
const result = ['1,2', '3,4,5', '7'];


//8
//Реализуй функцию `getBooksByGenre(genre)` , которая принимает на ход жанр и возвращает список книг, содержащих нужный
// жанр

// const books = [
//     {
//         title: "Преступление и наказание",
//         author: "Федор Достоевский",
//         genres: ["Классика", "Психологический роман"],
//         isRead: true
//     },
//     {
//         title: "1984",
//         author: "Джордж Оруэлл",
//         genres: ["Антиутопия", "Научная фантастика"],
//         isRead: false
//     },
//     {
//         title: "Мастер и Маргарита",
//         author: "Михаил Булгаков",
//         genres: ["Классика", "Фэнтези"],
//         isRead: false
//     },
//     {
//         title: "Гарри Поттер и философский камень",
//         author: "Джоан Роулинг",
//         genres: ["Фэнтези", "Приключения"],
//         isRead: false
//     },
//     {
//         title: "Три товарища",
//         author: "Эрих Мария Ремарк",
//         genres: ["Классика", "Роман"],
//         isRead: false
//     }
// ];
//
// const genres = ["Классика", "Психологический роман"];

function getBooksByGenre(genres) {
    return books.filter(book => genres.every(genre => book.genres.includes(genre))
    );
}

// const result = getBooksByGenre(genre);
// console.log(result);


//9
//Условие: дан массив объектов `{ name, age }`. Нужно оставить только тех, кому 18 и больше, а затем вернуть массив
// имён в верхнем регистре.

// Вход:
// const people = [
//     { name: 'Анна', age: 17 },
//     { name: 'Иван', age: 22 },
//     { name: 'Оля', age: 30 }
// ];

function res(people) {
    const adultPeople = people.filter(person => person.age >= 18);
    return adultPeople.map(person => person.name.toUpperCase());
}

// const result = res(people);
// console.log(result);

// Выход:
// const result = ['ИВАН', 'ОЛЯ'];


//10
//Условие: Напиши `groupSumBy(items, groupKey, valueKey)`, которая соберёт объект вида `{[group]: sum}`.

// Вход:
// const items = [
//     { dept: 'it', amount: 100 },
//     { dept: 'sales', amount: 40 },
//     { dept: 'it', amount: 60 },
//     { dept: 'hr', amount: 20 }
// ];
// const groupKey = 'dept';
// const valueKey = 'amount';

function groupSumBy(items, groupKey, valueKey) {
    const res = items.reduce((acc, item) => {
        const valueGroupKey = item[groupKey];
        if (!acc[valueGroupKey]) {
            acc[valueGroupKey] = item[valueKey];
        } else {
            acc[valueGroupKey] += item[valueKey];
        }
        return acc;
    }, {})
    return res;
}

// Вызов:
// const result = groupSumBy(items, groupKey, valueKey);
// console.log(result);

// Ожидаемый результат:
// const expected = { it: 160, sales: 40, hr: 20 };


//11
//Условие: дан массив студентов `{ name, grades }`, где `grades` — массив оценок. Нужно:
//1. вычислить средний балл каждого студента;
//2. оставить студентов со средним баллом от 4 и выше;
//3. вернуть массив имён.


// Вход:
// const students = [
//     { name: 'Аня', grades: [5, 4, 5] },
//     { name: 'Иван', grades: [3, 4, 3] },
//     { name: 'Оля', grades: [4, 4, 4] }
// ];

function res(students) {
    const studentsWithSumGrades = students.map(student => {
        const sum = student.grades.reduce((acc, grade) => acc + grade, 0);
        const average = sum / student.grades.length;
        return { name: student.name, average }
    })

    const result = studentsWithSumGrades.filter(student => student.average >= 4);

    return result.map(s => s.name);
}

// const result = res(students);
// console.log(result);

// Выход:
// const result = ['Аня', 'Оля'];


//12
//Условие: дан массив постов `{ title, tags }`,
//где `tags` — массив тегов. Нужно:

//1. собрать все теги в один массив;
//2. посчитать, сколько раз встречается каждый тег;
//3. вернуть объект с количеством.


// Вход:
// const posts = [
//     { title: 'JS Basics', tags: ['js', 'frontend'] },
//     { title: 'React Hooks', tags: ['react', 'js'] },
//     { title: 'CSS Grid', tags: ['css', 'frontend'] }
// ];

function res(posts) {
    const resTags = posts.reduce((acc, post) => {
        const tags = post.tags;
        tags.forEach(t => {
            if (!(acc[t])) {
                acc[t] = 1
            } else {
                acc[t] += 1
            }
        })
        return acc;
    }, {})
    return resTags;
}

// const result = res(posts);
// console.log(result);

// Выход:
// const result = { js: 2, frontend: 2, react: 1, css: 1 };


//13
//Условие: дан массив фильмов `{ title, rating, year }`. Нужно:

//1. оставить фильмы с рейтингом от 8;
//2. отсортировать их по году (по убыванию);
//3. вернуть массив названий.


// Вход:
// const movies = [
//     { title: 'Фильм A', rating: 7.5, year: 2020 },
//     { title: 'Фильм B', rating: 8.3, year: 2022 },
//     { title: 'Фильм C', rating: 8.1, year: 2019 }
// ];

function res(movies) {
    const filterMovies = movies.filter(m => m.rating >= 8);
    const sortWithYear = filterMovies.sort((a, b) => b.year - a.year);
    return sortWithYear.map(m => m.title)
}

// const result = res(movies);
// console.log(result);

// Выход:
// const result = ['Фильм B', 'Фильм C'];


//14
//Условие: дан массив пользователей `{ name, email, role }`. Нужно:
// 1. оставить только администраторов (`role: 'admin'`);
// 2. вернуть массив email.

// Вход:
// const users = [
//     { name: 'Анна', email: 'anna@mail.com', role: 'user' },
//     { name: 'Иван', email: 'ivan@mail.com', role: 'admin' },
//     { name: 'Оля', email: 'olya@mail.com', role: 'admin' }
// ];

function res(users) {
    return users.filter((user => user.role === 'admin')).map(user => user.email);
}

// const result = res(users);
// console.log(result);


// Выход:
// const result = ['ivan@mail.com', 'olya@mail.com'];


//15
//Условие: даны товары `{ title, price, active }`.
//Оставить `active`, отсортировать по `price` по убыванию,
//взять топ-3, вернуть заголовки.

// Вход:
// const products = [
//     { title: 'A', price: 90, active: true },
//     { title: 'B', price: 340, active: true },
//     { title: 'C', price: 210, active: false },
//     { title: 'D', price: 500, active: true },
//     { title: 'E', price: 120, active: true }
// ];

function res(products) {
    const activeProduct = products.filter(p => p.active);
    const sortWithPrice = activeProduct.sort((a, b) => b.price - a.price).slice(0,3);
    return sortWithPrice.map(p => p.title)
}

// const result = res(products);
// console.log(result);

// Выход:
//const result = ['D', 'B', 'E'];


//16
//Условие: отзывы { text, rating }. Написать функцию,
//которая возьмет отзывы с минимальной длинной N (text >= N )
//символов и посчитает средний rating (округлить до 2 знаков).

// Вход:
// const reviews = [
//     { text: 'Норм', rating: 3.5 },
//     { text: 'Очень понравилось, буду рекомендовать!', rating: 5 },
//     { text: 'Сойдет', rating: 4 },
//     { text: 'Не понравилось: долго и дорого.', rating: 2.25 },
//     { text: 'Отлично!', rating: 4.8 },
//     { text: 'Качественно, быстро, без лишних вопросов.', rating: 4.2 },
//     { text: '', rating: 1 },
// ];

// const N = 5;


function res(reviews, N) {
    const  filteredText = reviews.filter(r => r.text.length >= N);
    const sum = filteredText.reduce((acc, review) => acc + review.rating, 0);
    const average = sum/filteredText.length;
    return Math.round(average  * 100) / 100;
}

// const result = res(reviews, N);
// console.log(result);

// Выход:
//const result = ['D', 'B', 'E'];


//17
//Условие: Напиши функцию `routeTotals(routes, minSegments)`,
//которая оставляет маршруты с количеством сегментов `>= minSegments`
//и возвращает `{ id, total }`, где `total` — сумма `distance`.

// Вход:
// const routes = [
//     { id: 'r1', segments: [{ distance: 10 }, { distance: 15 }] },
//     { id: 'r2', segments: [{ distance: 5 }] },
//     { id: 'r3', segments: [{ distance: 7 }, { distance: 8 }, { distance: 10 }] }
// ];
// const minSegments = 2;

function routeTotals(routes, minSegments) {
    const filtered = routes.filter(r => r.segments.length >= minSegments);
    const res = filtered.map(route => {
        const total = route.segments.reduce((acc, s) => acc + s.distance, 0);
        return {
            id: route.id,
            total,
        }
    })
    return res;
}

// Вызов:
// const result = routeTotals(routes, minSegments);
// console.log(result);

// Ожидаемый результат:
// const expected = [
//   { id: 'r1', total: 25 },
//   { id: 'r3', total: 25 }
// ];


//18
//Условие: Напиши функцию
//`allLowStockAreExpensive(inventory, lowStockThreshold, minPrice)`, которая возвращает `true`, если все товары
//с `stock < lowStockThreshold` имеют `price > minPrice`.

// Вход:
// const inventory = [
//     { name: 'A', stock: 3,  price: 120 },
//     { name: 'B', stock: 10, price: 50 },
//     { name: 'C', stock: 2,  price: 90 }
// ];
// const lowStockThreshold = 5;
// const minPrice = 100;

function allLowStockAreExpensive(inventory, lowStockThreshold, minPrice) {
    const filtered = inventory.filter(
        item => item.stock < lowStockThreshold && item.price <= minPrice
    );

    return filtered.length === 0;
}

// Вызов:
// const result = allLowStockAreExpensive(inventory, lowStockThreshold, minPrice);
// console.log(result);

// Ожидаемый результат:
//const expected = false;


//19
//Условие: Напиши `balanceByType(tx, typeKey, amountKey)`, которая вернёт `{ income: sum, expense: sum,
// total: income - expense }`. Типы могут быть любыми строками, но сумму total считать как `income - expense`
// (если они есть).

// Вход:
// const tx = [
//     { type: 'income', amount: 1000 },
//     { type: 'expense', amount: 300 },
//     { type: 'expense', amount: 200 },
//     { type: 'income', amount: 500 }
// ];
// const typeKey = 'type';
// const amountKey = 'amount';

function balanceByType(tx, typeKey, amountKey) {
    const sum = tx.reduce((acc, item) => {
        const valueType = item[typeKey];
        if (!(valueType in acc)) {
            acc[valueType] = item[amountKey];
        } else {
            acc[valueType] += item[amountKey];
        }
        return acc;
    }, {})
    const total = (sum.income ?? 0) - (sum.expense ?? 0);
    return {...sum, total}
}

// Вызов:
// const result = balanceByType(tx, typeKey, amountKey);
// console.log(result)

// Ожидаемый результат:
// const expected = { income: 1500, expense: 500, total: 1000 };
