const filmContent = document.getElementById('filmContent');

function getMovieId() {
    return new URLSearchParams(window.location.search).get('id');
}

async function loadFilm() {
    const id = getMovieId();
    if (!id) {
        filmContent.innerHTML = '<p>ID фильма не указан</p>';
        return;
    }

    try {
        const res = await fetch(`http://185.72.144.247:7757/films/${id}`);
        if (!res.ok) throw new Error('Ошибка');
        const film = await res.json();

        filmContent.innerHTML = `
            <div class="film-detail__card">
                <div class="film-detail__poster">
                    <img src="http://185.72.144.247:7757${film.poster_URL}" alt="${film.title}">
                </div>
                <div class="film-detail__info">
                    <h1 class="film-detail__title">${film.title}</h1>
                    <div class="film-detail__rating">⭐ ${film.rating}</div>
                    <div class="film-detail__meta"><span>📅 ${film.year}</span></div>
                    <div class="film-detail__overview">${film.description || 'Описание отсутствует'}</div>
                </div>
            </div>
        `;
    } catch (err) {
        filmContent.innerHTML = '<p>Ошибка загрузки</p>';
    }
}

loadFilm();