// ПРОСТОЙ СКРИПТ ДЛЯ ГАЛЕРЕИ

// Функция для подсчёта фотографий
function countPhotos() {
    let photos = document.querySelectorAll('.photo');
    let counter = document.getElementById('count');
    
    if (counter) {
        counter.textContent = photos.length;
    }
    
    console.log('Найдено фотографий:', photos.length);
}

// Функция для работы с лайками
function setupLikes() {
    let likeButtons = document.querySelectorAll('.like-btn');
    let totalLikesElement = document.getElementById('total-likes');
    let totalLikes = 0;
    
    // Для каждой кнопки лайка
    likeButtons.forEach(function(button) {
        // При клике на кнопку
        button.addEventListener('click', function() {
            let likesSpan = this.querySelector('.like-count');
            let currentLikes = parseInt(likesSpan.textContent);
            
            if (this.classList.contains('liked')) {
                // Убираем лайк
                currentLikes--;
                totalLikes--;
                this.classList.remove('liked');
            } else {
                // Добавляем лайк
                currentLikes++;
                totalLikes++;
                this.classList.add('liked');
            }
            
            // Обновляем счётчики
            likesSpan.textContent = currentLikes;
            totalLikesElement.textContent = totalLikes;
            
            // Анимация
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
            
            console.log('Лайков всего:', totalLikes);
        });
    });
}

// Функция для работы фильтров
function setupFilters() {
    let filterButtons = document.querySelectorAll('.filter-btn');
    let imageCards = document.querySelectorAll('.image-card');
    let imageCounterSpan = document.getElementById('image-counter');
    
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Убираем active у всех кнопок
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            // Добавляем active текущей кнопке
            this.classList.add('active');
            
            let filterValue = this.getAttribute('data-filter');
            let visibleCount = 0;
            
            // Фильтруем карточки
            imageCards.forEach(function(card) {
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                    visibleCount++;
                } else {
                    let cardCategory = card.getAttribute('data-category');
                    if (cardCategory === filterValue) {
                        card.classList.remove('hidden');
                        visibleCount++;
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
            
            // Обновляем счётчик изображений
            if (imageCounterSpan) {
                imageCounterSpan.textContent = visibleCount;
            }
            
            console.log('Показано изображений:', visibleCount);
        });
    });
}

// Функция для переключения вида (сетка/список)
function setupViewToggle() {
    let gridViewBtn = document.getElementById('grid-view');
    let listViewBtn = document.getElementById('list-view');
    let galleryGrid = document.getElementById('image-gallery');
    
    if (gridViewBtn && listViewBtn && galleryGrid) {
        gridViewBtn.addEventListener('click', function() {
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
            galleryGrid.classList.remove('list-view');
        });
        
        listViewBtn.addEventListener('click', function() {
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
            galleryGrid.classList.add('list-view');
        });
    }
}

// Функция для обновления счётчика изображений при загрузке
function updateImageCounter() {
    let imageCards = document.querySelectorAll('.image-card');
    let imageCounterSpan = document.getElementById('image-counter');
    
    if (imageCounterSpan) {
        imageCounterSpan.textContent = imageCards.length;
    }
}

// Когда страница загрузится
document.addEventListener('DOMContentLoaded', function() {
    console.log('Галерея загружена!');
    
    updateImageCounter();
    countPhotos();
    setupLikes();
    setupFilters();
    setupViewToggle();
    
    // Показываем, что JavaScript работает
    setTimeout(function() {
        console.log('✅ JavaScript работает правильно!');
    }, 1000);
});