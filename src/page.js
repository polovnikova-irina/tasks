const forwardBtn = document.getElementById("forward");
const backBtn = document.getElementById("back");
const inputSearch = document.getElementById("search");
const result = document.getElementById("cards");
const description = document.getElementById("description");
const count = document.getElementById("count");

let data;
let currentPage = 1;
let debounceTimer;

inputSearch.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    currentPage = 1;
    getCharacter();
  }, 400);
});
result.addEventListener("click", handleCardClick);
forwardBtn.addEventListener("click", forwardBtnClick);
backBtn.addEventListener("click", backBtnClick);

async function getCharacter() {
  try {
    const name = inputSearch.value;

    if (name.length === 0) {
      reset();
      return;
    }

    result.innerText = "Загрузка...";
    count.hidden = true;

    await fetchCharacters(name);

    const cards = renderCards(data);
    result.innerHTML = `${cards.join("")}`;

    updatePagination();
  } catch (err) {
    count.hidden = true;
    result.innerHTML = `<p>${err.message}</p>`;
  }
}

async function fetchCharacters(name) {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/?page=${currentPage}&name=${name}`,
  );

  if (res.status === 404) {
    throw new Error("Нет результатов");
  }

  if (!res.ok) {
    throw new Error("Ошибка получения карточек");
  }
  count.hidden = false;

  return (data = await res.json());
}

function renderCards(data) {
  return data.results.map((card) => {
    return `
        <li id="${card.id}" class="card">
        <img class="card-img" src="${card.image}" />
        <p class="card-name">${card.name}</p>
        </li>
        `;
  });
}

function handleCardClick(e) {
  const card = e.target.closest(".card");
  if (!card) {
    return;
  }
  const currentCard = data.results.find((item) => item.id === Number(card.id));
  const jsonCard = JSON.stringify(currentCard, null, 1);
  description.innerHTML = `<pre>${jsonCard}</pre>`;
}

function updatePagination() {
  const totalPage = data.info.pages;

  count.innerHTML = `Страница ${currentPage} из ${totalPage}`;

  forwardBtn.disabled = data.info.next === null;
  backBtn.disabled = data.info.prev === null;
}

function forwardBtnClick() {
  if (data.info.next === null) {
    return;
  }
  currentPage += 1;
  getCharacter();
}

function backBtnClick() {
  if (data.info.prev === null) {
    return;
  }
  currentPage -= 1;
  getCharacter();
}

function reset() {
  count.hidden = true;
  result.innerText = "";
  description.innerText = "";
}
