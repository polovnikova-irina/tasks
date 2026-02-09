//1
//Условие: Дан массив товаров.Сгруппируйте их по категориям.
const products = [
    { name: 'Футболка', category: 'Одежда', price: 15 },
    { name: 'Джинсы', category: 'Одежда', price: 50 },
    { name: 'Телефон', category: 'Электроника', price: 500 },
    { name: 'Наушники', category: 'Электроника', price: 80 }
];

function groupByCategory(products) {
    const res = products.reduce((acc, product) => {
        const category = product.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(product);
        return acc;
    }, {})
    return res;
}

console.log(groupByCategory(products))


//2
//Рассчитайте общую сумму и средний чек для заказов.
const orders = [
    { id: 1, amount: 100 },
    { id: 2, amount: 150 },
    { id: 3, amount: 200 },
    { id: 4, amount: 50 }
];

function getOrderStats(orders) {
    const total= orders.reduce((acc, order) => {
        const amount = order.amount
        return acc + amount;
    }, 0)
    const average = total / orders.length;
    return {total, average}

}

console.log(getOrderStats(orders));


//3
//Найдите товар, который был заказан наибольшее количество раз

const orders = [
    { id: 1, product: 'Футболка', quantity: 2 },
    { id: 2, product: 'Джинсы', quantity: 1 },
    { id: 3, product: 'Футболка', quantity: 3 },
    { id: 4, product: 'Кроссовки', quantity: 1 },
    { id: 5, product: 'Джинсы', quantity: 2 }
];

function findMostPopularProduct(orders) {
    const res = orders.reduce((acc, order) => {
        const product = order.product;
        const quantity = order.quantity;
        if (!acc[product]) {
            acc[product] = quantity;
        } else {
            acc[product] = acc[product] + quantity;
        }
        return acc;
    }, {})

    let maxQuantity = 0;
    let maxProductName;
    for (let key in res) {
        if (res[key] > maxQuantity) {
            maxQuantity = res[key];
            maxProductName  = key;
        }
    }
    return `"${maxProductName}" (общее количество: ${maxQuantity})`
}

console.log(findMostPopularProduct(orders));
// Ожидаемый результат: 'Футболка' (общее количество: 5)


//4
//Объедините информацию о пользователях и их заказах.

const users = [
    { id: 1, name: 'Анна' },
    { id: 2, name: 'Петр' }
];

const orders = [
    { userId: 1, product: 'Книга', price: 10 },
    { userId: 2, product: 'Мышь', price: 25 },
    { userId: 1, product: 'Клавиатура', price: 40 }
];

function mergeUsersWithOrders(users, orders) {
    const res = [];

    for (let i = 0; i < users.length; i++) {
        const user = users[i];

        const userOrders = [];
        let totalSpent = 0;

        for (let j = 0; j < orders.length; j++) {
            const order = orders[j];

            if (user.id === order.userId) {
                userOrders.push({product: order.product, price: order.price});
                totalSpent += order.price;
            }
        }
        res.push({
            id: user.id,
            name: user.name,
            orders: userOrders,
            totalSpent })
    }
    return res;
}

console.log(mergeUsersWithOrders(users, orders));


//5
//Условие: Сгруппируйте продажи по месяцам
//и посчитайте общую выручку для каждого месяца.

const sales = [
    { date: '2024-01-15', amount: 100 },
    { date: '2024-01-20', amount: 150 },
    { date: '2024-02-05', amount: 200 },
    { date: '2024-02-10', amount: 50 },
    { date: '2024-03-15', amount: 300 }
];

function groupSalesByMonth(sales) {
    const res = sales.reduce((acc, sale) => {
        const date = sale.date.slice(0, 7);
        if(!acc[date]) {
            acc[date] = sale.amount;
        } else {
            acc[date] += sale.amount;
        }
        return acc;
    }, {})
    return res;
}

console.log(groupSalesByMonth(sales));


//6
//Условие: Найдите `N` товара с наибольшей ценой.

const products = [
    { name: 'Футболка', price: 15 },
    { name: 'Джинсы', price: 50 },
    { name: 'Кроссовки', price: 80 },
    { name: 'Куртка', price: 120 },
    { name: 'Носки', price: 5 }
];

const N =3;

function getTopExpensiveProducts(products, N) {
    const arr = [...products];
    const productsSort = arr.sort((a, b) => (b.price - a.price));
    const res = productsSort.slice(0, N);
    return res;
}

console.log(getTopExpensiveProducts(products, N));


//7
//Условие: Проанализируйте структуру компании с отделами и сотрудниками.
// Задачи:
// 0.1. Найти отдел с самой высокой средней зарплатой
// 0.2. Найти сотрудников с опытом больше 3 лет
// 0.3. Составить общий список всех навыков компании (без дубликатов)
// 0.4. Рассчитать общий фонд зарплаты

const company = {
    name: "TechCorp",
    departments: [
        {
            name: "Development",
            employees: [
                { name: "John", salary: 5000, skills: ["JavaScript", "React"], years: 3 },
                { name: "Alice", salary: 6000, skills: ["Node.js", "Python"], years: 5 }
            ]
        },
        {
            name: "Design",
            employees: [
                { name: "Bob", salary: 4500, skills: ["Figma", "UI/UX"], years: 2 },
                { name: "Eva", salary: 5500, skills: ["Illustrator", "Photoshop"], years: 4 }
            ]
        }
    ]
};

//0.1
function maxSelaryDepartmant(company) {
    let maxSalaryDepartment;
    let maxAverage = 0;
    for (const department of company.departments) {
        let sum = 0;
        for (const employe of department.employees) {
            sum += employe.salary;
        }
        const average = sum / department.employees.length;
        if (average > maxAverage) {
            maxAverage = average;
            maxSalaryDepartment = department.name;
        }
    }
    return maxSalaryDepartment;
}
console.log(maxSelaryDepartmant(company));

//0.2
function employeesName(company) {
    const res = [];
    for (const department of company.departments) {
        for (const employee of department.employees) {
            if (employee.years > 3) {
                res.push(employee.name);
            }
        }
    }
    return res;
}
console.log(employeesName(company));

//0.3
function employeesSkills(company) {
    const res = new Set();
    for (const department of company.departments) {
        for (const employe of department.employees) {
            for (const skill of employe.skills) {
                res.add(skill);
            }
        }
    }
    return [...res];
}

//0.4
function allSalary(company) {
    let allSalary = 0;
    for (const department of company.departments) {
        for (const employe of department.employees) {
            allSalary += employe.salary;
        }
    }
    return allSalary;
}


//8
//Условие: Проанализируйте структуру компании с отделами и сотрудниками.

// Исходные данные от API
const apiResponse = {
    "user-data": {
        "user-id": 123,
        "user-info": {
            "first-name": "John",
            "last-name": "Doe",
            "contact-details": {
                "email-address": "john@mail.com",
                "phone-number": "+123456789"
            }
        },
        "order-history": [
            { "order-id": "A1", "order-date": "2024-01-15", "total-amount": 150 },
            { "order-id": "A2", "order-date": "2024-02-20", "total-amount": 200 }
        ]
    }
};

// Нужно преобразовать в:
/*
{
  userId: 123,
  fullName: "John Doe",
  email: "john@mail.com",
  totalOrders: 2,
  totalSpent: 350,
  recentOrderDate: "2024-02-20"
}
*/


function result(apiResponse) {
    const res = {};
    const userData = apiResponse["user-data"];
    res.userId = userData["user-id"];
    res.fullName = `${userData["user-info"]["first-name"]} ${userData["user-info"]["last-name"]}`;
    res.email = userData["user-info"]["contact-details"]["email-address"];
    res.totalOrders = userData["order-history"].length;

    const orders = userData["order-history"];
    const sumSpent = orders.reduce((acc, order) => {
        acc += order["total-amount"];
        return acc;
    }, 0);

    res.totalSpent = sumSpent;
    res.recentOrderDate = orders[orders.length-1]["order-date"];
    return res;
}

console.log(result(apiResponse));


//9
//Условие: Найдите все товары, которые соответствуют
//критериям поиска (название содержит строку и цена в диапазоне).


const products = [
    { name: 'iPhone 13', category: 'Телефоны', price: 800 },
    { name: 'Samsung Galaxy', category: 'Телефоны', price: 700 },
    { name: 'MacBook Pro', category: 'Ноутбуки', price: 2000 },
    { name: 'iPad Air', category: 'Планшеты', price: 600 }
];

function filterProducts(products, { name , minPrice, maxPrice }) {
    const filterItem = products.filter((product) => {
        return product.name.toLowerCase().includes(name.toLowerCase()) &&
            product.price >= minPrice && product.price <= maxPrice;
    });
    return filterItem;
}

console.log(filterProducts(products, { name: 'phone', minPrice: 600, maxPrice: 900 }))

// Ожидаемый результат: [
//   { name: 'iPhone 13', category: 'Телефоны', price: 800 },
//   { name: 'Samsung Galaxy', category: 'Телефоны', price: 700 }
// ]


