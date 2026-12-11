document.addEventListener('DOMContentLoaded', () => {
    console.log('Панель умного дома загружена');

    // Пример: можно добавить обработку кликов, если нужно
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Здесь можно добавить логику перед переходом, например, логгирование
            console.log(`Переход в раздел: ${item.textContent.trim()}`);
        });
    });
});
