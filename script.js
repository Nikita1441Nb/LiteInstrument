window.addEventListener("load", () => {
  const welcomeTexts = document.querySelectorAll(".Welcome");
  const iinSection = document.querySelector(".iinSection");

  setTimeout(() => {
    welcomeTexts.forEach(el => el.classList.add("move-up"));
  }, 10);

  setTimeout(() => {
    iinSection.style.opacity = "1";
  }, 1000); // увеличил время, чтобы анимация приветствия успела отыграть
});

// Блок переменных  
const iinText = document.getElementById("iinSectionText");
const iinBut = document.getElementById("iinbutton");
const iininput = document.getElementById("iininput");
const catalog = document.querySelector(".catalog");
const navbar = document.querySelector(".navbar");
const iinSection = document.querySelector(".iinSection");

// Скрываем каталог по умолчанию
catalog.style.display = "none";
navbar.style.display = "none";

// Блок функций
iinBut.addEventListener("click", () => {
  const iin = iininput.value.trim();

  if (iin.length !== 1 || isNaN(iin)) {
    iinText.textContent = "ИИН введен некорректно";
    return;
  }

  const lastdigit = parseInt(iin[iin.length - 1]);
  if (lastdigit % 2 === 0) {
    iinText.textContent = "Арестов нет";
  } else {
    iinText.textContent = "Аресты есть";
  }

  // Анимация исчезновения секции
  setTimeout(() => {
    iinSection.classList.add("move-up");
  }, 1000);

  // Когда анимация завершится, показываем каталог и navbar
  iinSection.addEventListener("animationend", () => {
    navbar.style.display = "flex";
    navbar.style.opacity = "1";
    catalog.style.display = "grid";
    catalog.style.opacity = "1";
  }, { once: true }); // { once: true } — чтобы обработчик не срабатывал повторно
});

// ===== Каталог =====

let toolsData = [];

function renderCatalog(data) {
  catalog.innerHTML = ""; // очищаем старые карточки перед добавлением новых

  data.forEach(tool => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = tool.image;
    img.alt = tool.name;

    const price = document.createElement("h1");
    price.textContent = tool.price + "₸";

    const title = document.createElement("h3");
    title.textContent = tool.name;

    card.appendChild(img);
    card.appendChild(price);
    card.appendChild(title);
    catalog.appendChild(card);
  });
}

// Загружаем JSON
fetch('catalog.json')
  .then(response => response.json())
  .then(data => {
    toolsData = data;
    console.log('Загружено:', toolsData);
    renderCatalog(toolsData); // рендерим весь каталог по умолчанию
  })
  .catch(err => console.error("Ошибка загрузки catalog.json:", err));

// ===== Кнопки категорий =====

const buttons = document.querySelectorAll(".tool");

buttons.forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    const category = button.dataset.category;

    // Если выбрана "все"
    if (category === "all") {
      renderCatalog(toolsData);
      console.log("Показан весь каталог");
      return;
    }

    // Иначе фильтруем по категории
    const filtered = toolsData.filter(item => item.category === category);
    renderCatalog(filtered);
    console.log("Выбрана категория:", category);
  });
});
