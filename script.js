
// Floating hearts animation
const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart-particle";

    const heartSymbols = ["❤️", "💕", "💗", "💖", "✨", "🌸"];

    heart.innerHTML = heartSymbols[
        Math.floor(Math.random() * heartSymbols.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 700);


// Surprise Button
function showSurprise() {
    const message = document.getElementById("surpriseMessage");

    message.classList.add("show");

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Extra celebration hearts
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 100);
    }
}


// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// Scroll reveal animation
const revealElements = document.querySelectorAll(
    ".quality-card, .memory-card, .promise, .about-card, .letter-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    observer.observe(element);
});

console.log("❤️ Made with Love for Your Princess!");


// Romantic Music Player
function toggleMusic() {
    const music = document.getElementById("loveMusic");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play();
        button.innerHTML = "⏸ Pause Our Love Music";
    } else {
        music.pause();
        button.innerHTML = "🎵 Play Our Love Music";
    }
}

// Surprise Button
function showSurprise() {
    const message = document.getElementById("surpriseMessage");

    message.style.display = "block";

    for (let i = 0; i < 35; i++) {
        createHeart();
    }

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Floating Hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = ["❤️", "💕", "💗", "💖", "🌸"][
        Math.floor(Math.random() * 5)
    ];

    heart.className = "floating-love-heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Background Hearts
setInterval(createHeart, 1200);

// Love Counter
// IMPORTANT: Replace this date with your special date.
const loveStartDate = new Date("2007-10-20T00:00:00");

function updateLoveCounter() {
    const now = new Date();
    const difference = now - loveStartDate;

    if (difference < 0) return;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateLoveCounter();
setInterval(updateLoveCounter, 1000);

