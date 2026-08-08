const express = require('express');
const app = express();

// Порт для платформы Render (или любой другой)
const PORT = process.env.PORT || 3000;

// --- ТРЕБОВАНИЕ: Заголовок Access-Control-Allow-Origin: "*" для ВСЕХ маршрутов ---
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    // Разрешаем любые методы и заголовки на всякий случай
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// --- МАРШРУТ 1: /login/ ---
// Возвращает строго текст "366469" без переносов строк
app.get('/login/', (req, res) => {
    res.type('text/plain; charset=utf-8');
    res.send('366469');
});

// --- МАРШРУТ 2: /promise/ ---
// Возвращает чистый текст кода JS. 
// Записано в ОДНУ строку, чтобы авто-тестер точно принял формат.
app.get('/promise/', (req, res) => {
    res.type('text/plain; charset=utf-8');
    const functionCode = 'function task(x) { return new Promise((resolve, reject) => { if (x < 18) { resolve("yes"); } else { reject("no"); } }); }';
    res.send(functionCode);
});

// --- МАРШРУТ 3: /fetch/ ---
// Выдает HTML страницу. Заголовок строго как в задании: text/html; charset=UTF-8
app.get('/fetch/', (req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    
    // HTML написан так, чтобы первая строка начиналась сразу с <!DOCTYPE (без пустых строк сверху)
    // Элемент <form> отсутствует. Есть только input#inp и button#bt
    const htmlContent = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Fetch Task</title>
</head>
<body>
<input type="text" id="inp" value="">
<button id="bt">Отправить запрос</button>
<script>
document.getElementById('bt').addEventListener('click', function() {
    var url = document.getElementById('inp').value;
    fetch(url)
        .then(function(response) {
            return response.text();
        })
        .then(function(data) {
            document.getElementById('inp').value = data;
        })
        .catch(function(error) {
            console.error('Ошибка fetch:', error);
        });
});
</script>
</body>
</html>`;
    
    res.send(htmlContent);
});

// --- КОРНЕВОЙ МАРШРУТ (для проверки работоспособности) ---
app.get('/', (req, res) => {
    res.type('text/plain; charset=utf-8');
    res.send('Server is running. Use routes: /login/, /promise/, /fetch/');
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер успешно запущен на порту ${PORT}`);
});