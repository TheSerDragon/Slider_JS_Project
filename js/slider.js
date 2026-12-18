// ===== Slider data =====
const SLIDES = [
    {
        city: 'Rostov-on-Don<br>LCD Admiral',
        area: '81 m²',
        time: '3.5 months',
        cost: 'Upon request',
        image: 'assets/images/slide-1.jpg'
    },
    {
        city: 'Sochi<br>Thieves',
        area: '105 m²',
        time: '4 months',
        cost: 'Upon request',
        image: 'assets/images/slide-2.jpg'
    },
    {
        city: 'Rostov-on-Don<br>Patriotic',
        area: '93 m²',
        time: '3 months',
        cost: 'Upon request',
        image: 'assets/images/slide-3.jpg'
    }
];

// ===== State =====
let currentIndex = 0;

// ===== DOM elements =====
const cityEl = document.getElementById('city');
const areaEl = document.getElementById('area');
const timeEl = document.getElementById('time');
const costEl = document.getElementById('cost');
const imageEl = document.getElementById('slide-image');

const tabs = document.querySelectorAll('.projects__tab');
const dots = document.querySelectorAll('.dot');

const prevArrow = document.querySelector('.arrow--left');
const nextArrow = document.querySelector('.arrow--right');

// ===== Render function =====
function renderSlide(index) {
    // Кольцевая логика
    if (index < 0) {
        index = SLIDES.length - 1;
    }
    if (index >= SLIDES.length) {
        index = 0;
    }

    currentIndex = index;

    // Обновление контента
    cityEl.innerHTML = SLIDES[index].city;
    areaEl.textContent = SLIDES[index].area;
    timeEl.textContent = SLIDES[index].time;
    costEl.textContent = SLIDES[index].cost;
    imageEl.src = SLIDES[index].image;

    // Активные вкладки
    tabs.forEach(tab => tab.classList.remove('active'));
    tabs[index].classList.add('active');

    // Активные точки
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

// ===== Events =====

// Стрелки
prevArrow.addEventListener('click', () => {
    renderSlide(currentIndex - 1);
});

nextArrow.addEventListener('click', () => {
    renderSlide(currentIndex + 1);
});

// Точки
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = Number(dot.dataset.index);
        renderSlide(index);
    });
});

// Ссылки сверху
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const index = Number(tab.dataset.index);
        renderSlide(index);
    });
});

// ===== Init =====
renderSlide(currentIndex);
