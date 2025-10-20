const countdownContainer = document.getElementById("countdownContainer");
const card = document.getElementById("card");
const smallHeartsContainer = document.getElementById("smallHearts");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let clicked = false;

document.body.addEventListener("click", () => {
    if (clicked) return;
    clicked = true;

    // Phát nhạc
    music.play().catch(() => console.log("Nhạc bị chặn"));

    const numbers = [3, 2, 1];
    let index = 0;

    function showNextNumber() {
        if (index >= numbers.length) {
            // Hiện thiệp sau countdown
            card.style.opacity = 1;
            card.style.transform = "translate(-50%, -50%) scale(1)";

            // Sau khi thiệp hiện, bắt đầu hiệu ứng trái tim và bóng bay
            setTimeout(() => {
                startSmallHearts();
                startBalloons();
            }, 500);

            return;
        }

        const num = document.createElement("span");
        num.classList.add("count-number");
        num.textContent = numbers[index];
        countdownContainer.appendChild(num);

        setTimeout(() => {
            num.remove();
            index++;
            showNextNumber();
        }, 1000);
    }

    showNextNumber();
});

// Nút bật/tắt nhạc
musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (music.paused) {
        music.play();
        musicBtn.textContent = "Tắt Nhạc";
    } else {
        music.pause();
        musicBtn.textContent = "Bật Nhạc";
    }
});

// Trái tim nhỏ bay từ dưới lên quanh thiệp, to hơn
function createSmallHeart() {
    const heart = document.createElement("div");
    heart.classList.add("small-heart");

    // Lấy bounding box của card
    const cardRect = card.getBoundingClientRect();

    // Xuất phát từ dưới thiệp
    const startX = cardRect.left + Math.random() * cardRect.width;
    const startY = cardRect.bottom;
    heart.style.left = startX + "px";
    heart.style.top = startY + "px";

    // Di chuyển lên trên random x/y
    const moveX = (Math.random() - 0.5) * 100; // +/-50px ngang
    const moveY = - (150 + Math.random() * 100); // lên 150-250px
    heart.style.setProperty('--x', moveX + 'px');
    heart.style.setProperty('--y', moveY + 'px');

    // Animation duration nhanh
    heart.style.animationDuration = (2 + Math.random() * 1.5) + "s";

    smallHeartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}

function startSmallHearts() {
    // Tần suất dày: 10 trái tim/giây
    setInterval(createSmallHeart, 100);
}

// Bóng bay pastel to hơn
function createBalloon() {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    const cardRect = card.getBoundingClientRect();
    balloon.style.left = cardRect.left + Math.random() * cardRect.width + "px";
    balloon.style.background = `hsl(${Math.random() * 360}, 70%, 85%)`;
    balloon.style.animationDuration = 4 + Math.random() * 3 + "s";

    smallHeartsContainer.appendChild(balloon);
    setTimeout(() => balloon.remove(), 7000);
}

function startBalloons() {
    setInterval(createBalloon, 500);
}
