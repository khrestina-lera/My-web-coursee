

document.addEventListener("DOMContentLoaded", () => {
    // ===== ДАНІ ПЛАТІВОК =====

    const records = [
        {
            title: "Abbey Road",
            artist: "The Beatles",
            genre: "Rock",
            year: 1969,
            rating: 9.8,
            description: "Легендарний альбом британського гурту The Beatles."
        },
        {
            title: "Thriller",
            artist: "Michael Jackson",
            genre: "Pop",
            year: 1982,
            rating: 9.9,
            description: "Один із найвідоміших поп-альбомів в історії музики."
        },
        {
            title: "Kind of Blue",
            artist: "Miles Davis",
            genre: "Jazz",
            year: 1959,
            rating: 9.7,
            description: "Класичний джазовий альбом Miles Davis."
        },
        {
            title: "The Dark Side of the Moon",
            artist: "Pink Floyd",
            genre: "Rock",
            year: 1973,
            rating: 9.9,
            description: "Культовий альбом гурту Pink Floyd."
        },
        {
            title: "Back to Black",
            artist: "Amy Winehouse",
            genre: "Jazz",
            year: 2006,
            rating: 9.5,
            description: "Відомий альбом британської співачки Amy Winehouse."
        },
        {
            title: "Random Access Memories",
            artist: "Daft Punk",
            genre: "Pop",
            year: 2013,
            rating: 9.6,
            description: "Альбом французького електронного дуету Daft Punk."
        }
    ];

    // ===== СТИЛІ =====

    const styles = document.createElement("style");

    styles.textContent = `
        .vinyl-collection {
            padding: 40px 20px;
            max-width: 1100px;
            margin: auto;
        }

        .vinyl-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin: 25px 0;
        }

        .dropdown {
            position: relative;
        }

        .dropdown-button {
            padding: 12px 20px;
            background: #222;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 15px;
        }

        .dropdown-button:hover {
            background: #555;
        }

        .dropdown-menu {
            position: absolute;
            top: calc(100% + 8px);
            left: 0;
            min-width: 170px;
            background: white;
            color: #222;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,.15);
            padding: 6px;
            z-index: 20;
            opacity: 0;
            visibility: hidden;
            transform: translateY(-10px);
            transition: .25s ease;
        }

        .dropdown.open .dropdown-menu {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .dropdown-menu button {
            display: block;
            width: 100%;
            padding: 10px;
            border: none;
            background: white;
            text-align: left;
            cursor: pointer;
            border-radius: 5px;
        }

        .dropdown-menu button:hover,
        .dropdown-menu button:focus {
            background: #eee;
        }

        .vinyl-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
        }

        .vinyl-card {
            padding: 22px;
            background: #f5f0e8;
            color: #222;
            border-radius: 12px;
            box-shadow: 0 3px 12px rgba(0,0,0,.08);
        }

        .vinyl-card h3 {
            margin-top: 0;
        }

        .details-button {
            padding: 10px 18px;
            border: none;
            border-radius: 6px;
            background: #222;
            color: white;
            cursor: pointer;
        }

        .details-button:hover {
            background: #555;
        }

        .no-records {
            padding: 20px;
            text-align: center;
        }

        .modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,.7);
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: opacity .3s ease, visibility .3s ease;
        }

        .modal-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        .modal-window {
            background: #fff;
            color: #222;
            padding: 30px;
            border-radius: 14px;
            width: 100%;
            max-width: 450px;
            position: relative;
            transform: translateY(20px) scale(.95);
            transition: transform .3s ease;
        }

        .modal-overlay.active .modal-window {
            transform: translateY(0) scale(1);
        }

        .modal-close {
            position: absolute;
            top: 12px;
            right: 15px;
            border: none;
            background: none;
            font-size: 28px;
            cursor: pointer;
        }

        body.modal-open {
            overflow: hidden;
        }

        @media (max-width: 500px) {
            .vinyl-filters {
                flex-direction: column;
            }

            .dropdown-button {
                width: 100%;
            }

            .modal-window {
                padding: 25px 20px;
            }
        }
    `;

    document.head.appendChild(styles);

    // ===== СТВОРЕННЯ КОЛЕКЦІЇ =====

    const collection = document.createElement("section");

    collection.className = "vinyl-collection";
    collection.id = "vinyl-collection";

    collection.innerHTML = `
        <h2>Наша колекція платівок</h2>
        <p>Обирай улюблену музику та відкривай нові альбоми!</p>

        <div class="vinyl-filters">

            <div class="dropdown">
                <button class="dropdown-button" aria-expanded="false">
                    Сортувати ▾
                </button>
                <div class="dropdown-menu">
                    <button data-sort="rating">За рейтингом</button>
                    <button data-sort="year">За роком</button>
                    <button data-sort="title">За назвою</button>
                </div>
            </div>

            <div class="dropdown">
                <button class="dropdown-button" aria-expanded="false">
                    Жанр ▾
                </button>
                <div class="dropdown-menu">
                    <button data-genre="all">Усі жанри</button>
                    <button data-genre="Rock">Rock</button>
                    <button data-genre="Jazz">Jazz</button>
                    <button data-genre="Pop">Pop</button>
                </div>
            </div>

            <div class="dropdown">
                <button class="dropdown-button" aria-expanded="false">
                    Рік ▾
                </button>
                <div class="dropdown-menu">
                    <button data-year="all">Усі роки</button>
                    <button data-year="1959">1959</button>
                    <button data-year="1969">1969</button>
                    <button data-year="1973">1973</button>
                    <button data-year="1982">1982</button>
                    <button data-year="2006">2006</button>
                    <button data-year="2013">2013</button>
                </div>
            </div>

        </div>

        <div class="vinyl-grid"></div>
    `;

    const plansSection = document.querySelector("#plans");

    if (plansSection) {
        plansSection.before(collection);
    } else {
        document.querySelector("main").append(collection);
    }

    const grid = collection.querySelector(".vinyl-grid");

    // ===== ВІДОБРАЖЕННЯ ПЛАТІВОК =====

    let selectedGenre = "all";
    let selectedYear = "all";
    let selectedSort = "rating";

    function renderRecords() {
        let filtered = records.filter(record => {
            const genreMatch =
                selectedGenre === "all" ||
                record.genre === selectedGenre;

            const yearMatch =
                selectedYear === "all" ||
                record.year === Number(selectedYear);

            return genreMatch && yearMatch;
        });

        if (selectedSort === "rating") {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        if (selectedSort === "year") {
            filtered.sort((a, b) => b.year - a.year);
        }

        if (selectedSort === "title") {
            filtered.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        grid.innerHTML = "";

        if (filtered.length === 0) {
            grid.innerHTML =
                `<p class="no-records">Платівок не знайдено.</p>`;
            return;
        }

        filtered.forEach(record => {
            const card = document.createElement("article");

            card.className = "vinyl-card";

            const title = document.createElement("h3");
            title.textContent = record.title;

            const artist = document.createElement("p");
            artist.textContent = "Виконавець: " + record.artist;

            const genre = document.createElement("p");
            genre.textContent = "Жанр: " + record.genre;

            const year = document.createElement("p");
            year.textContent = "Рік: " + record.year;

            const rating = document.createElement("p");
            rating.textContent = "Рейтинг: " + record.rating;

            const button = document.createElement("button");
            button.className = "details-button";
            button.textContent = "Детальніше";

            button.addEventListener("click", () => {
                openModal(record, button);
            });

            card.append(title, artist, genre, year, rating, button);
            grid.appendChild(card);
        });
    }

    // ===== DROPDOWN =====

    const dropdowns = collection.querySelectorAll(".dropdown");

    function closeDropdowns() {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove("open");

            dropdown.querySelector(".dropdown-button")
                .setAttribute("aria-expanded", "false");
        });
    }

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector(".dropdown-button");

        button.addEventListener("click", event => {
            event.stopPropagation();

            const wasOpen = dropdown.classList.contains("open");

            closeDropdowns();

            if (!wasOpen) {
                dropdown.classList.add("open");
                button.setAttribute("aria-expanded", "true");
            }
        });

        dropdown.querySelectorAll(".dropdown-menu button")
            .forEach(option => {
                option.addEventListener("click", () => {

                    if (option.dataset.sort) {
                        selectedSort = option.dataset.sort;
                        button.textContent =
                            "Сортувати: " + option.textContent + " ▾";
                    }

                    if (option.dataset.genre) {
                        selectedGenre = option.dataset.genre;
                        button.textContent =
                            "Жанр: " + option.textContent + " ▾";
                    }

                    if (option.dataset.year) {
                        selectedYear = option.dataset.year;
                        button.textContent =
                            "Рік: " + option.textContent + " ▾";
                    }

                    renderRecords();
                    closeDropdowns();
                });
            });
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".dropdown")) {
            closeDropdowns();
        }
    });

    // ===== МОДАЛЬНЕ ВІКНО =====

    const overlay = document.createElement("div");

    overlay.className = "modal-overlay";

    overlay.innerHTML = `
        <div class="modal-window"
             role="dialog"
             aria-modal="true"
             aria-labelledby="modal-title"
             tabindex="-1">

            <button class="modal-close" aria-label="Закрити">
                &times;
            </button>

            <h2 id="modal-title"></h2>
            <div class="modal-content"></div>

        </div>
    `;

    document.body.appendChild(overlay);

    const modal = overlay.querySelector(".modal-window");
    const closeButton = overlay.querySelector(".modal-close");
    const modalContent = overlay.querySelector(".modal-content");

    let previousFocus = null;

    function openModal(record, trigger) {
        previousFocus = trigger;

        document.querySelector("body").classList.add("modal-open");

        overlay.querySelector("#modal-title").textContent =
            record.title;

        modalContent.innerHTML = `
            <p><strong>Виконавець:</strong> ${record.artist}</p>
            <p><strong>Жанр:</strong> ${record.genre}</p>
            <p><strong>Рік випуску:</strong> ${record.year}</p>
            <p><strong>Рейтинг:</strong> ${record.rating}/10</p>
            <p>${record.description}</p>
        `;

        overlay.classList.add("active");

        closeDropdowns();

        closeButton.focus();
    }

    function closeModal() {
        overlay.classList.remove("active");

        document.body.classList.remove("modal-open");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    closeButton.addEventListener("click", closeModal);

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    // ===== КЛАВІАТУРА =====

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            if (overlay.classList.contains("active")) {
                closeModal();
            }

            closeDropdowns();
        }

        // Фокус-ловушка модального вікна
        if (
            event.key === "Tab" &&
            overlay.classList.contains("active")
        ) {
            event.preventDefault();
            closeButton.focus();
        }
    });

    // ===== ЗАПУСК =====

    renderRecords();

});
