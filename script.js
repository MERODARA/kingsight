const header__menuBurger = document.querySelector(".header__menu-burger");
const header__menuList = document.querySelector(".header__menu-list");
let data = [];
const films__cards = document.querySelector(".films__cards");

if (header__menuBurger && header__menuList) {
    header__menuBurger.addEventListener('click', function() {
        header__menuList.classList.toggle("header__menu--active");
    });
}

let currentPage = 1;
const perPage = 20;

function drawCards() {
    films__cards.innerHTML = '';
    const start = (currentPage - 1) * perPage;
    const pageData = data.slice(start, start + perPage);

    pageData.forEach(card => {
        films__cards.innerHTML += `
            <div class="films__card">
                <img class="films__card-img" src="http://185.72.144.247:7757${card.poster_URL}" alt="${card.title}">
                <h3 class="films__card-title">${card.title}</h3>
                <div class="films__card-wrapper">
                    <p class="films__card-desc">${card.year}</p>
                    <p class="films__card-desc">Рейтинг: ${card.rating}</p>
                </div>
                <a class="films__card-link" href="film.html?id=${card.id}">Перейти</a>
            </div>
        `;
    });

    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(data.length / perPage);
    const paginationDiv = document.getElementById('pagination');

    if (totalPages <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }

    let html = `<button data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>← Назад</button>`;

    for (let i = 1; i <= totalPages; i++) {
        html += `<button data-page="${i}" class="${i === currentPage ? 'active' : ''}">${i}</button>`;
    }

    html += `<button data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Вперёд →</button>`;

    paginationDiv.innerHTML = html;

    paginationDiv.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.dataset.page);
            if (!isNaN(page) && page !== currentPage && page >= 1 && page <= totalPages) {
                currentPage = page;
                drawCards();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

async function get_films() {
    try {
        let res = await fetch("http://185.72.144.247:7757/films");
        if (!res.ok) throw new Error("Ошибка! " + res.status);
        data = await res.json();
        console.log(data);
        drawCards();
    } catch (err) {
        console.error(err);
    }
}

window.addEventListener("load", function() {
    get_films();
});