const cards = document.querySelectorAll(".game-card");

cards.forEach(card => { 
    card.onclick = () => {
        const gameClass = [...card.classList].find(c => c !== "game-card");
        window.location.href = gameClass + ".html";
    };
});

const search = document.getElementById("search");

search.addEventListener("input", function () {
    const query = this.value.toLowerCase();

    cards.forEach(card => {
        const cardTitle = card.querySelector("h2").textContent.toLowerCase();

        if (cardTitle.includes(query)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});

const filter = document.getElementById("filter");

filter.addEventListener("change", function () {
    const genre = filter.value.toLowerCase();

    cards.forEach(card => {

        const cardBadges = card.querySelectorAll(".badge");
        let found = false;

        cardBadges.forEach(badge => {
            if (badge.textContent.toLowerCase() === genre) {
                found = true;
            }
        });

        if (genre === "genres") {
            card.style.display = "block";
        } else if (found) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupText = document.getElementById("popup-text");
const popupButton = document.getElementById("popup-button");
const closeButton = document.querySelector(".close");

const badges = document.querySelectorAll(".badge");

const description = {
    MOBA: {
        title: "MOBA",
        text: "Описание жанра MOBA"
    },

    Valve: {
        title: "Valve",
        text: "Разработчик и издатель игры."
    },

    "2013": {
        title: "Дата выхода",
        text: "Игра вышла в 2013 году."
    }
};

badges.forEach(badge => {
    badge.addEventListener("click", event => {
        event.stopPropagation();

        const key = badge.textContent.trim();
        const info = description[key];

        if (!info) {
            return;
        }

        popupTitle.textContent = info.title;
        popupText.textContent = info.text;
        popup.style.display = "flex";
    });
});

closeButton.addEventListener("click", () => {
    popup.style.display = "none";
});