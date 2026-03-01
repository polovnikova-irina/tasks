const root = document.querySelector("#root");

root.innerHTML = `
  <div>
    <h1>Поиск покемона</h1>
    <div>
      <input class="input" style="min-width: 200px" placeholder="Введите имя покемона..." />
      <button class="button">Найти</button>
    </div>
    <div class="result"></div>
  </div>
`;

const input = document.querySelector(".input");
const button = document.querySelector(".button");
const result = document.querySelector(".result");

button.addEventListener("click", fetchPokemon);

async function fetchPokemon() {
    const name = input.value;
    button.disabled = true;
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!res.ok) throw new Error("Ошибка загрузки покемона");

        const data = await res.json();

        result.innerHTML = `
        <div> 
        <div><h2>${data.name}</h2></div>
        <div><img src="${data.sprites.front_default}"></div>
        <div><b>Характеристики</b></div>
        <div><p><b>Вес: </b>${data.weight / 10} кг</p></div>
        <div><p><b>Рост: </b>${data.height / 10} м</p></div>
        <div><p><b>ID: </b>${data.id}</p></div>
        <div><b>Типы</b></div>
        <div><p>${data.types[0].type.name}</p></div>
        </div>
        `;
    } catch (err) {
        result.innerHTML = `
            <div>
              <div class="error" style="color: red; margin-top: 10px;">${err.message}</div>
            </div>
          `;
    } finally {
        button.disabled = false;
    }
}


