const express = require('express');
const path = require('path');
const app = express();

// Порт, на котором будет работать приложение (важно для хостингов)
const PORT = process.env.PORT || 3000;

// --- ТРЕБОВАНИЕ: Заголовок Access-Control-Allow-Origin: "*" для ВСЕХ маршрутов ---
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    next();
});

// --- МАРШРУТ 1: /login/ ---
// Требование: возвращает текст "366469"
// ВАЖНО: обратите внимание на слэш в конце!
app.get('/login/', (req, res) => {
    res.send('366469');
});

// --- МАРШРУТ 2: /promise/ ---
// Требование: возвращает ЧИСТЫЙ ТЕКСТ с кодом JS функции task(x)
app.get('/promise/', (req, res) => {
    // Устанавливаем заголовок, чтобы браузер понимал, что это просто текст
    res.type('text/plain'); 
    
    // Код функции в виде строки. 
    // Логика: если x < 18, промис успешен (yes), иначе ошибка (no)
    const functionCode = `function task(x) {
        return new Promise((resolve, reject) => {
            if (x < 18) {
                resolve("yes");
            } else {
                reject("no");
            }
        });
    }`;
    
    res.send(functionCode);
});

// --- МАРШРУТ 3: /fetch/ ---
// Требование: выдает HTML страницу с полем ввода, кнопкой и скриптом fetch
app.get('/fetch/', (req, res) => {
    // Устанавливаем правильную кодировку UTF-8 (хотя Express часто делает это сам, лучше указать явно)
    res.type('text/html; charset=utf-8');
    
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
        <meta charset="UTF-8">
        <title>Fetch Task</title>
    </head>
    <body>
        <!-- Пункт А: поле ввода с id="inp" -->
        <input type="text" id="inp" value="">
        
        <!-- Пункт Б: кнопка с id="bt" -->
        <button id="bt">Отправить запрос</button>

        <script>
            // Находим элементы на странице
            const button = document.getElementById('bt');
            const inputField = document.getElementById('inp');

            // Пункт В: При щелчке по кнопке...
            button.addEventListener('click', function() {
                // Получаем адрес, который ввел пользователь (или тестер) в поле ввода
                const targetUrl = inputField.value;

                // Обращаемся к этому адресу с помощью fetch
                fetch(targetUrl)
                    .then(response => {
                        // Примечание 1: преобразовать Response с помощью метода text()
                        return response.text();
                    })
                    .then(data => {
                        // Пункт Г: Поместить результат в поле inp вместо старого значения
                        inputField.value = data;
                    })
                    .catch(error => {
                        console.error('Ошибка при выполнении fetch:', error);
                        inputField.value = 'Ошибка запроса';
                    });
            });
        </script>
        
        <!-- Пункт Д: Страница НЕ должна содержать элемент form. (Здесь его нет, всё сделано через JS) -->
    </body>
    </html>
    `;
    
    res.send(htmlContent);
});

// --- КОРНЕВОЙ МАРШРУТ (для проверки работоспособности) ---
app.get('/', (req, res) => {
    res.send('Сервер работает! Перейдите по адресам /login/, /promise/ или /fetch/');
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});