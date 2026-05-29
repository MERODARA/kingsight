const header__menuBurger = document.querySelector(".header__menu-burger");
const header__menuList = document.querySelector(".header__menu-list");
if (header__menuBurger && header__menuList) {
    header__menuBurger.addEventListener('click', function() {
        header__menuList.classList.toggle("header__menu--active");
    });
}

let currentPage = 1;
let totalPages = 1;
let allMovies = [];

async function fetchTop250() {
    document.getElementById('topGrid').innerHTML = '<div class="loading">Загрузка...</div>';

    try {
        const res = await fetch("http://185.72.144.247:7757/films");
        const data = await res.json();
        allMovies = data.sort((a, b) => b.rating - a.rating).slice(0, 250);
        totalPages = Math.ceil(allMovies.length / 20);
        currentPage = 1;
        renderMovies();
        renderPagination();
    } catch (err) {
        console.error(err);
        document.getElementById('moviesGrid').innerHTML = '<div class="loading">Ошибка загрузки</div>';
    }
}

function renderMovies() {
    const grid = document.getElementById('moviesGrid');
    const start = (currentPage - 1) * 20;
    const pageMovies = allMovies.slice(start, start + 20);

    grid.innerHTML = pageMovies.map(m => `
        <div class="films__card">
            <img class="films__card-img" src="http://185.72.144.247:7757${m.poster_URL}" alt="${m.title}">
            <h3 class="films__card-title">${m.title}</h3>
            <div class="films__card-wrapper">
                <p class="films__card-desc">${m.year}</p>
                <p class="films__card-desc">Рейтинг: ${m.rating}</p>
            </div>
            <a class="films__card-link" href="film.html?id=${m.id}">Перейти</a>
        </div>
    `).join('');
}

function renderPagination() {
    const pag = document.getElementById('pagination');
    if (totalPages <= 1) { pag.innerHTML = ''; return; }

    let html = `<button data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>← Назад</button>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `<button data-page="${i}" class="${i === currentPage ? 'active' : ''}">${i}</button>`;
    }
    html += `<button data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Вперёд →</button>`;
    pag.innerHTML = html;

    pag.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const p = parseInt(btn.dataset.page);
            if (!isNaN(p) && p !== currentPage && p >= 1 && p <= totalPages) {
                currentPage = p;
                renderMovies();
                renderPagination();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

fetchTop250();