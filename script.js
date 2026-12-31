
const openBtn = document.getElementById("openBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const hero = document.getElementById("hero");
const letter = document.getElementById("letter");
const finalMessage = document.getElementById("finalMessage");

// Open the love letter
openBtn.addEventListener("click", () => {
    hero.style.display = "none";
    letter.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHearts(15);
});

// Reveal the final surprise
surpriseBtn.addEventListener("click", () => {
    finalMessage.style.display = "block";
    surpriseBtn.style.display = "none";

    createHearts(40);

    finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Floating hearts
function createHearts(amount) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            const heart = document.createElement("div");

            heart.className = "floating-heart";
            heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = (12 + Math.random() * 20) + "px";
            heart.style.animationDuration = (4 + Math.random() * 5) + "s";

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 10000);
        }, i * 100);
    }
}

// Background star animation
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = Array.from({ length: 100 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5,
        opacity: Math.random()
    }));
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.fill();

        star.opacity += (Math.random() - 0.5) * 0.04;
        star.opacity = Math.max(0.15, Math.min(1, star.opacity));
    });

    requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
drawStars();
