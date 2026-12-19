/* ============================================================
   main.js — дыхательная практика «Дыхание по квадрату»

   Что делает скрипт:
   1. Находит на странице квадрат, текст и кнопку.
   2. По клику на кнопку запускает смену фаз каждые 4 секунды.
   3. При повторном клике останавливает практику.

   Файл подключён на всех страницах сайта. На страницах,
   где нужных элементов нет, скрипт ничего не делает.
   ============================================================ */


// const — значение, которое мы не меняем.
// let — значение, которое можно менять.
const PHASE_TIME = 4000; // одна фаза длится 4 секунды (4000 миллисекунд)

// Номер фазы: 0 — вдох, 1 — задержка, 2 — выдох, 3 — задержка.
let breathPhase = 0;

// Здесь хранится таймер. Пока он null, практика не идёт.
let breathTimer = null;


// Находим элементы страницы по их id.
const square = document.getElementById('square');
const timerText = document.getElementById('timer-text');
const startButton = document.getElementById('start-btn');


// Если элементов нет, значит, мы не на странице дыхания — не выполняем код ниже.
// Знак && означает «и»: проверяем, что на странице есть все три элемента сразу.
if (square && timerText && startButton) {

    // Показывает одну фазу дыхания.
    function showPhase() {
        if (breathPhase === 0) {
            // Вдох: добавляем класс expand — квадрат увеличивается.
            square.classList.add('expand');
            timerText.textContent = 'Вдох...';
        } else if (breathPhase === 1) {
            // Задержка после вдоха: квадрат остаётся большим.
            timerText.textContent = 'Задержка...';
        } else if (breathPhase === 2) {
            // Выдох: убираем класс expand — квадрат уменьшается.
            square.classList.remove('expand');
            timerText.textContent = 'Выдох...';
        } else {
            // Задержка после выдоха.
            timerText.textContent = 'Задержка...';
        }

        // Готовим номер следующей фазы.
        breathPhase = breathPhase + 1;

        // После фазы №3 снова переходим к фазе №0 (вдох).
        if (breathPhase === 4) {
            breathPhase = 0;
        }
    }

    // Запускает практику.
    function startBreathing() {
        breathPhase = 0; // начинаем с вдоха
        startButton.textContent = 'Остановить';

        // Показываем вдох сразу, не дожидаясь первых 4 секунд.
        showPhase();

        // setInterval повторяет функцию showPhase каждые 4 секунды.
        breathTimer = setInterval(showPhase, PHASE_TIME);
    }

    // Останавливает практику и возвращает всё в исходное состояние.
    function stopBreathing() {
        clearInterval(breathTimer); // отменяем повтор
        breathTimer = null;         // запоминаем, что практика остановлена
        breathPhase = 0;

        square.classList.remove('expand');
        timerText.textContent = 'Нажмите кнопку ниже';
        startButton.textContent = 'Начать практику';
    }

    // Клик по кнопке.
    // Если таймера нет (практика не идёт) — запускаем.
    // Если таймер есть (практика идёт) — останавливаем.
    startButton.addEventListener('click', function () {
        if (breathTimer === null) {
            startBreathing();
        } else {
            stopBreathing();
        }
    });
}
