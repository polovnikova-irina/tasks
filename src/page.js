const forwardBtn = document.getElementById('forward');
const backBtn = document.getElementById('back');
const joke = document.querySelector('.joke');
const counter = document.querySelector('.counter');


const jokes = [];
let currentIndex = -1;

forwardBtn.addEventListener("click", getForwardJoke);
backBtn.addEventListener("click", getBackJoke);

getForwardJoke();

async function getForwardJoke (){
    try {
        const res = await fetch('https://official-joke-api.appspot.com/jokes/random');
        if (!res.ok)  {
            throw new Error(`Ошибка загрузки шутки`);
        }

        const data = await res.json();
        jokes.push(data);
        currentIndex = jokes.length - 1;
        renderText(data);
        updateCountAndIndex();
    } catch (err) {
        joke.innerHTML = `<p>${err.message}</p>`;
    }
}

function getBackJoke () {
    if (currentIndex === 0) {
        return;
    }
    currentIndex--;
    renderText(jokes[currentIndex]);
    updateCountAndIndex();
}

function renderText(data) {
    joke.innerHTML = `
        <div><h2>${data.setup}</h2></div>
        <div><p>${data.punchline}</p></div>
        `;
};

function updateCountAndIndex() {
    counter.textContent = `Шутка ${currentIndex + 1} из ${jokes.length}`;
    backBtn.disabled = currentIndex === 0;
}