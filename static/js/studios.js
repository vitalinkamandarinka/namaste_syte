/* ============================================================
   studios.js — поиск студий йоги через API 2ГИС

   Скрипт делает три шага:
   1. Получает от 2ГИС ID города по его названию.
   2. Загружает 10 студий йоги в этом городе.
   3. Показывает название и адрес каждой студии.

   Файл подключён на всех страницах сайта, поэтому сначала
   проверяем, есть ли на странице форма поиска.
   ============================================================ */


// const — значение, которое нельзя перезаписать.
// let — значение, которое можно менять.
const API_KEY = '32c17f61-7f69-4aba-b881-c9f829e769ad'; // ключ для доступа к 2ГИС
const API_URL = 'https://catalog.api.2gis.com/3.0/items'; // адрес API 2ГИС


// Находим элементы страницы по их id.
const cityForm = document.getElementById('city-search-form');
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-city-btn');
const statusMessage = document.getElementById('status-message');
const studiosList = document.getElementById('studios-list');


// Проверяем, что мы на странице студий и все элементы найдены.
// && означает «и»: код ниже выполнится, только если есть все элементы.
if (cityForm && cityInput && searchButton && statusMessage && studiosList) {

    // Пока идёт поиск, эта переменная равна true.
    // Она не даёт запустить второй поиск одновременно.
    let isSearching = false;


    // Показывает карточки студий.
    function showStudios(studios) {
        // Очищаем старые карточки.
        studiosList.innerHTML = '';

        // Перебираем студии по одной.
        for (let i = 0; i < studios.length; i++) {
            const studio = studios[i];

            // Создаём карточку с классом card.
            const card = document.createElement('div');
            card.className = 'card';

            // Название студии.
            // textContent вставляет обычный текст, поэтому HTML-код
            // из данных не выполнится — это защита от вредного кода.
            const name = document.createElement('h3');
            name.textContent = studio.name;
            card.appendChild(name);

            // Адрес. Если адреса нет, показываем заглушку.
            const address = document.createElement('p');
            address.textContent = studio.address_name || studio.full_name || 'Адрес не указан';
            card.appendChild(address);

            // Добавляем готовую карточку в список на странице.
            studiosList.appendChild(card);
        }
    }


    // Ищет город и загружает студии.
    // async — значит, внутри есть await: мы ждём ответы от сервера.
    async function searchCity() {
        // Если поиск уже идёт, не запускаем второй.
        if (isSearching) {
            return;
        }

        // Название города без лишних пробелов по краям.
        const city = cityInput.value.trim();

        // Если поле пустое, просто выходим.
        if (city === '') {
            return;
        }

        // Начинаем поиск. Очищаем старые карточки и сообщение.
        isSearching = true;
        searchButton.disabled = true; // кнопку пока нельзя нажимать
        studiosList.innerHTML = '';
        statusMessage.textContent = '';

        // try/catch: пробуем выполнить запросы. Если произойдёт ошибка,
        // пользователь ничего не увидит, а подробности попадут в консоль.
        try {
            // ШАГ 1. Ищем город по названию.
            // encodeURIComponent кодирует пробелы и русские буквы для ссылки.
            const cityUrl = API_URL
                + '?q=' + encodeURIComponent(city)
                + '&type=adm_div.city'
                + '&key=' + API_KEY;

            const cityResponse = await fetch(cityUrl);

            // fetch не считает ошибкой ответ сервера с кодом 404 или 500.
            // Поэтому проверяем, что ответ успешный.
            if (!cityResponse.ok) {
                throw new Error('Ошибка при поиске города');
            }

            const cityData = await cityResponse.json();

            // Если город не нашёлся, выходим без сообщения.
            if (!cityData.result || !cityData.result.items
                || cityData.result.items.length === 0) {
                return;
            }

            // Берём первый найденный город.
            const cityItem = cityData.result.items[0];

            // ШАГ 2. Загружаем студии в этом городе.
            const studiosUrl = API_URL
                + '?q=' + encodeURIComponent('йога')
                + '&city_id=' + encodeURIComponent(cityItem.id)
                + '&type=branch'   // ищем организации (студии)
                + '&page_size=10'  // просим 10 студий
                + '&page=1'        // первая страница
                + '&key=' + API_KEY;

            const response = await fetch(studiosUrl);

            if (!response.ok) {
                throw new Error('Ошибка при загрузке студий');
            }

            const data = await response.json();

            // Получаем список студий из ответа API.
            // Если списка нет, используем пустой массив.
            const items = (data.result && data.result.items)
                ? data.result.items
                : [];

            // ШАГ 3. Показываем название и адрес каждой студии.
            showStudios(items);

            // Сообщение показываем только при успешном поиске.
            if (items.length > 0) {
                statusMessage.textContent = 'Найдено студий: ' + items.length
                    + ' в городе ' + cityItem.name + '.';
            }
        } catch (error) {
            // Ошибку не показываем пользователю — выводим её только в консоль.
            console.error('Ошибка при поиске студий:', error);
        } finally {
            // Блок finally выполняется всегда: и после успеха, и после ошибки.
            isSearching = false;
            searchButton.disabled = false; // снова разрешаем нажимать кнопку
        }
    }


    // Когда пользователь отправляет форму (нажал «Найти» или Enter),
    // вызываем поиск. preventDefault() не даёт странице перезагрузиться.
    cityForm.addEventListener('submit', function (event) {
        event.preventDefault();
        searchCity();
    });
}
