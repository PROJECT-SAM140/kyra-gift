const heart = document.getElementById("heart");

// Heart shape formula
function inHeart(x, y) {
    return Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y <= 0;
}

const size = 38;

for (let y = 1.3; y > -1.3; y -= 0.14) {

    for (let x = -1.3; x < 1.3; x += 0.10) {

        if (inHeart(x, y)) {

            const span = document.createElement("span");

            span.innerText = "Kyra";

            span.style.position = "absolute";

            span.style.left = `${(x + 1.3) * 145}px`;

            span.style.top = `${(1.3 - y) * 130}px`;

            span.style.fontSize = "22px";

            span.style.fontWeight = "bold";

            span.style.fontFamily = "'Poppins', sans-serif";

            span.style.color = "#ff4da6";

            span.style.textShadow =
                "0 0 8px #ff4da6, 0 0 18px hotpink";

            span.style.opacity = "0";

            span.style.transition =
                "all 1.5s ease";

            heart.appendChild(span);

            setTimeout(() => {

                span.style.opacity = "1";

            }, Math.random() * 2500);

        }

    }

}
// Floating hearts

function createHeart() {

    const h = document.createElement("div");

    h.innerHTML = "💖";

    h.style.position = "fixed";
    h.style.left = Math.random() * window.innerWidth + "px";
    h.style.top = window.innerHeight + "px";

    h.style.fontSize = (18 + Math.random() * 22) + "px";

    h.style.opacity = "0.9";

    h.style.pointerEvents = "none";

    h.style.zIndex = "2";

    document.body.appendChild(h);

    let y = window.innerHeight;

    const speed = 1 + Math.random() * 2;

    const drift = (Math.random() - 0.5) * 1.5;

    let x = parseFloat(h.style.left);

    const move = setInterval(() => {

        y -= speed;

        x += drift;

        h.style.top = y + "px";

        h.style.left = x + "px";

        h.style.opacity = y / window.innerHeight;

        if (y < -50) {

            clearInterval(move);

            h.remove();

        }

    }, 20);

}

setInterval(createHeart, 350);