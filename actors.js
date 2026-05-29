let currentPage = 1;
let totalPages = 1;
let isLoading = false;
let allActors = [];

async function fetchActors() {
    if (isLoading) return;
    isLoading = true;

    document.getElementById('actorsGrid').innerHTML = `
        <div class="loader"><div class="loader-spinner"></div><p>Загрузка актёров...</p></div>
    `;

    try {
        const res = await fetch("http://185.72.144.247:7757/films");
        const data = await res.json();

        const actorMap = {};

        data.forEach(film => {
            if (film.actors && Array.isArray(film.actors)) {
                film.actors.forEach(actor => {
                    if (!actorMap[actor]) {
                        actorMap[actor] = { name: actor, movies: 0 };
                    }
                    actorMap[actor].movies++;
                });
            }
        });

        allActors = Object.values(actorMap).sort((a, b) => b.movies - a.movies);
        totalPages = Math.ceil(allActors.length / 20);
        currentPage = 1;

        renderActors();
        renderPagination();
    } catch (error) {
        console.error('Ошибка:', error);
        document.getElementById('actorsGrid').innerHTML = '<div class="loader"><p>❌ Ошибка загрузки</p></div>';
    } finally {
        isLoading = false;
    }
}

function renderActors() {
    const grid = document.getElementById('actorsGrid');
    const start = (currentPage - 1) * 20;
    const pageActors = allActors.slice(start, start + 20);

    if (pageActors.length === 0) {
        grid.innerHTML = '<div class="loader"><p>Нет данных об актёрах</p></div>';
        return;
    }

    grid.innerHTML = pageActors.map(actor => `
        <div class="actor-card">
            <img class="actor-photo" src="https://via.placeholder.com/150x150?text=Нет+фото" alt="${actor.name}">
            <div class="actor-name">${actor.name}</div>
            <div class="actor-movie-count">🎬 ${actor.movies} фильмов</div>
        </div>
    `).join('');
}

function renderPagination() {
    const paginationDiv = document.getElementById('pagination');
    if (totalPages <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }

    let pages = [];
    pages.push(`<button class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>◀ Назад</button>`);

    for (let i = 1; i <= totalPages; i++) {
        pages.push(`<button class="page-number ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`);
    }

    pages.push(`<button class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Вперед ▶</button>`);

    paginationDiv.innerHTML = pages.join('');

    document.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.dataset.page);
            if (!isNaN(page) && page !== currentPage && page >= 1 && page <= totalPages) {
                fetchActorsPage(page);
            }
        });
    });
}

function fetchActorsPage(page) {
    currentPage = page;
    renderActors();
    renderPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('burgerBtn').addEventListener('click', () => {
    document.getElementById('navMenu').classList.toggle('open');
});

fetchActors();