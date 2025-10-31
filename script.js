// Простой рабочий слайдер
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.billboard-slide');
    let currentSlide = 0;
    
    // Показываем текущий слайд
    function showSlide() {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlide].classList.add('active');
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide();
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide();
    }
    
    // Назначаем обработчики кнопок
    document.querySelector('.billboard-next').addEventListener('click', nextSlide);
    document.querySelector('.billboard-prev').addEventListener('click', prevSlide);
    
    // Автопрокрутка каждые 7 секунд
    setInterval(nextSlide, 7000);
});

// Функция для добавления товара в корзину
function addToCart(productName) {
    alert('Товар "' + productName + '" добавлен в корзину!');
}

// Функция для подписки на рассылку
function subscribe() {
    const email = document.getElementById('email-input').value;
    if (email) {
        alert('Спасибо за подписку! На адрес ' + email + ' будут приходить наши новости.');
        document.getElementById('email-input').value = '';
    } else {
        alert('Пожалуйста, введите ваш email');
    }
}

// Показываем специальное предложение через 3 секунды
setTimeout(function() {
    document.getElementById('special-offer').style.display = 'block';
}, 3000);

// Скрываем предложение при клике
document.getElementById('special-offer').addEventListener('click', function() {
    this.style.display = 'none';
});

