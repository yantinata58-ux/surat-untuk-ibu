
let currentPage = 1;
let isTransitioning = false;

function nextPage(pageNumber) {

    if (isTransitioning || pageNumber === currentPage) {
        return;
    }

    isTransitioning = true;

    const oldPage = document.getElementById(
        "page" + currentPage
    );

    const newPage = document.getElementById(
        "page" + pageNumber
    );

    oldPage.classList.add("exit");

    setTimeout(() => {

        oldPage.classList.remove("active", "exit");

        newPage.classList.add("active");

        currentPage = pageNumber;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        setTimeout(() => {
            isTransitioning = false;
        }, 850);

    }, 350);
}


// PESAN KEJUTAN HALAMAN TERAKHIR
function showSurprise() {

    const surprise = document.getElementById("surprise");

    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {
        surprise.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createHearts(15);
    }
}


// ANIMASI HATI DAN BUNGA MELAYANG
const decorations = [
    "❤️",
    "💕",
    "💗",
    "🌸",
    "🌷",
    "💖"
];

function createHearts(amount = 1) {

    const container = document.getElementById("hearts");

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "floating";

        heart.innerText =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (18 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }
}


// HATI TERUS BERTERBANGAN
setInterval(() => {
    createHearts();
}, 650);
