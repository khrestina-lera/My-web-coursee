
// ==========================================
// ДОМАШНЕЕ ЗАДАНИЕ №11 — КИНОАНАЛИТИКА
// ==========================================

// 1. ДАТАСЕТ

const movies = [
  { title: "Темний лицар", year: 2008, genre: "бойовик", rating: 9.0, boxOffice: 1006, director: "Крістофер Нолан" },
  { title: "Початок", year: 2010, genre: "фантастика", rating: 8.8, boxOffice: 837, director: "Крістофер Нолан" },
  { title: "Інтерстеллар", year: 2014, genre: "фантастика", rating: 8.7, boxOffice: 701, director: "Крістофер Нолан" },
  { title: "Оппенгеймер", year: 2023, genre: "драма", rating: 8.3, boxOffice: 976, director: "Крістофер Нолан" },
  { title: "Матриця", year: 1999, genre: "фантастика", rating: 8.7, boxOffice: 467, director: "Лана і Ліллі Вачовскі" },
  { title: "Форрест Гамп", year: 1994, genre: "драма", rating: 8.8, boxOffice: 678, director: "Роберт Земекіс" },
  { title: "Паразити", year: 2019, genre: "драма", rating: 8.5, boxOffice: 263, director: "Пон Джун Хо" },
  { title: "Аватар", year: 2009, genre: "фантастика", rating: 7.9, boxOffice: 2923, director: "Джеймс Кемерон" },
  { title: "Титанік", year: 1997, genre: "драма", rating: 7.9, boxOffice: 2264, director: "Джеймс Кемерон" },
  { title: "Джокер", year: 2019, genre: "драма", rating: 8.4, boxOffice: 1074, director: "Тодд Філліпс" },
  { title: "Вовк з Волл-стріт", year: 2013, genre: "драма", rating: 8.2, boxOffice: 407, director: "Мартін Скорсезе" },
  { title: "Гладіатор", year: 2000, genre: "бойовик", rating: 8.5, boxOffice: 465, director: "Рідлі Скотт" },
  { title: "Шалений Макс: Дорога люті", year: 2015, genre: "бойовик", rating: 8.1, boxOffice: 380, director: "Джордж Міллер" },
  { title: "Король Лев", year: 1994, genre: "анімація", rating: 8.5, boxOffice: 968, director: "Роджер Аллерс і Роб Мінкофф" },
  { title: "Захар Беркут", year: 2019, genre: "бойовик", rating: 6.7, boxOffice: 1.5, director: "Ахтем Сеітаблаєв" },
  { title: "Мавка. Лісова пісня", year: 2023, genre: "анімація", rating: 6.9, boxOffice: 21, director: "Олег Маламуж і Олександра Рубан" },
  { title: "Памфір", year: 2023, genre: "драма", rating: 7.1, boxOffice: 0.2, director: "Дмитро Сухолиткий-Собчук" }
];


// ==========================================
// 2. СІМ ОСНОВНИХ ФУНКЦІЙ
// ==========================================


// Функція 1 — ТОП фільмів за рейтингом

function topRated(movies, n) {
  return [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, n)
    .map(movie => movie.title);
}

console.log("1. Топ-5 фільмів:", topRated(movies, 5));
console.log("Топ-3 фільмів:", topRated(movies, 3));


// Функція 2 — Фільми після зазначеного року

function releasedAfter(movies, year) {
  return movies.filter(movie => movie.year > year);
}

console.log("2. Фільми після 2018 року:", releasedAfter(movies, 2018));
console.log("Фільми після 2023 року:", releasedAfter(movies, 2023));


// Функція 3 — Каса за жанрами

function boxOfficeByGenre(movies) {
  return movies.reduce((result, movie) => {
    result[movie.genre] = (result[movie.genre] || 0) + movie.boxOffice;
    return result;
  }, {});
}

console.log("3. Каса за жанрами:", boxOfficeByGenre(movies));


// Функція 4 — Середній рейтинг режисера

function directorRating(movies, director) {
  const directorMovies = movies.filter(
    movie => movie.director === director
  );

  if (directorMovies.length === 0) {
    return "Режисера не знайдено";
  }

  const total = directorMovies.reduce(
    (sum, movie) => sum + movie.rating, 0
  );

  return Number((total / directorMovies.length).toFixed(2));
}

console.log(
  "4. Рейтинг Нолана:",
  directorRating(movies, "Крістофер Нолан")
);

console.log(
  "Рейтинг Кемерона:",
  directorRating(movies, "Джеймс Кемерон")
);

console.log(
  "Рейтинг Спілберга:",
  directorRating(movies, "Стівен Спілберг")
);


// Функція 5 — Найприбутковіший рік

function bestYear(movies) {
  return movies.reduce((result, movie) => {
    result[movie.year] = (result[movie.year] || 0) + movie.boxOffice;
    return result;
  }, {});
}

function getBestYear(movies) {
  return Object.entries(bestYear(movies)).reduce(
    (best, [year, total]) => {
      return total > best.total
        ? { year: Number(year), total }
        : best;
    },
    { year: 0, total: 0 }
  );
}

console.log("5. Найприбутковіший рік:", getBestYear(movies));


// Функція 6 — Пошук фільму за назвою

function searchByTitle(movies, query) {
  return movies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
}

console.log("6. Пошук за буквою а:", searchByTitle(movies, "а"));
console.log("Пошук Мавки:", searchByTitle(movies, "МАВ"));
console.log("Пошук хоббіта:", searchByTitle(movies, "хоббіт"));


// Функція 7 — Рекомендація фільму

function recommend(movies, genre, minRating) {
  const candidates = movies.filter(movie =>
    movie.genre === genre && movie.rating > minRating
  );

  if (candidates.length === 0) {
    return "Нічого не знайдено";
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

console.log("7. Рекомендація драми:", recommend(movies, "драма", 8.4));
console.log("Рекомендація анімації:", recommend(movies, "анімація", 9));


// ==========================================
// 3. БОНУС — PIPELINE
// ==========================================

function top3DramasOf2010s(movies) {
  return movies
    .filter(movie =>
      movie.genre === "драма" &&
      movie.year >= 2010 &&
      movie.year <= 2019
    )
    .sort((a, b) => b.boxOffice - a.boxOffice)
    .slice(0, 3)
    .map(movie => movie.title);
}

console.log("Бонус. Топ-3 драми 2010-х:", top3DramasOf2010s(movies));

