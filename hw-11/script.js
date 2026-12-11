
// ==========================================
// ДОМАШНЕЕ ЗАВДАНИЕ №11 — КІНОАНАЛІТИКА
// ==========================================

// DATASET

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
// FUNCTION 1 — TOP RATED
// ==========================================

function topRated(movies, n) {
  return [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, n)
    .map(movie => movie.title);
}

console.log("1. TOP RATED:");
console.log(topRated(movies, 5));
console.log(topRated(movies, 3));


// ==========================================
// FUNCTION 2 — RELEASED AFTER
// ==========================================

function releasedAfter(movies, year) {
  return movies.filter(movie => movie.year > year);
}

console.log("2. RELEASED AFTER:");
console.log(releasedAfter(movies, 2018));
console.log(releasedAfter(movies, 2023));


// ==========================================
// FUNCTION 3 — BOX OFFICE BY GENRE
// ==========================================

function boxOfficeByGenre(movies) {
  return movies.reduce((result, movie) => {
    result[movie.genre] =
      (result[movie.genre] || 0) + movie.boxOffice;

    return result;
  }, {});
}

console.log("3. BOX OFFICE BY GENRE:");
console.log(boxOfficeByGenre(movies));


// ==========================================
// FUNCTION 4 — DIRECTOR RATING
// ==========================================

function directorRating(movies, director) {
  const directorMovies = movies.filter(
    movie => movie.director === director
  );

  if (directorMovies.length === 0) {
    return "Режисера не знайдено";
  }

  const average = directorMovies.reduce(
    (sum, movie) => sum + movie.rating, 0
  ) / directorMovies.length;

  return Number(average.toFixed(2));
}

console.log("4. DIRECTOR RATING:");
console.log(directorRating(movies, "Крістофер Нолан"));
console.log(directorRating(movies, "Джеймс Кемерон"));
console.log(directorRating(movies, "Стівен Спілберг"));


// ==========================================
// FUNCTION 5 — BEST YEAR
// ==========================================

function bestYear(movies) {
  const totals = movies.reduce((result, movie) => {
    result[movie.year] =
      (result[movie.year] || 0) + movie.boxOffice;

    return result;
  }, {});

  return Object.entries(totals).reduce(
    (best, [year, total]) => {
      return total > best.total
        ? { year: Number(year), total }
        : best;
    },
    { year: 0, total: 0 }
  );
}

console.log("5. BEST YEAR:");
console.log(bestYear(movies));


// ==========================================
// FUNCTION 6 — SEARCH BY TITLE
// ==========================================

function searchByTitle(movies, query) {
  return movies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
}

console.log("6. SEARCH BY TITLE:");
console.log(searchByTitle(movies, "а"));
console.log(searchByTitle(movies, "МАВ"));
console.log(searchByTitle(movies, "хоббіт"));


// ==========================================
// FUNCTION 7 — RECOMMEND
// ==========================================

function recommend(movies, genre, minRating) {
  const candidates = movies.filter(movie =>
    movie.genre === genre && movie.rating > minRating
  );

  if (candidates.length === 0) {
    return "Нічого не знайдено";
  }

  return candidates[
    Math.floor(Math.random() * candidates.length)
  ];
}

console.log("7. RECOMMEND:");
console.log(recommend(movies, "драма", 8.4));
console.log(recommend(movies, "анімація", 9));


// ==========================================
// BONUS — TOP 3 DRAMAS OF 2010s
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

console.log("BONUS — TOP 3 DRAMAS OF 2010s:");
console.log(top3DramasOf2010s(movies));


