const snowContainer = document.getElementById("snow");
const sparkleContainer = document.getElementById("sparkles");
const christmasStar = document.getElementById("christmasStar");

// Falling snow
function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");
    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
    snowflake.style.animationDuration = Math.random() * 5 + 7 + "s";
    snowflake.style.opacity = Math.random() * 0.6 + 0.2;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 12000);
}

setInterval(createSnowflake, 250);

// Clickable Christmas star
christmasStar.addEventListener("click", () => {

    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement("span");

        sparkle.classList.add("sparkle");
        sparkle.innerHTML = "✦";

        const rect = christmasStar.getBoundingClientRect();

        sparkle.style.left = rect.left + rect.width / 2 + "px";
        sparkle.style.top = rect.top + rect.height / 2 + "px";

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 65 + 25;

        sparkle.style.setProperty(
            "--move-x",
            Math.cos(angle) * distance + "px"
        );

        sparkle.style.setProperty(
            "--move-y",
            Math.sin(angle) * distance + "px"
        );

        sparkleContainer.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1200);
    }

    christmasStar.style.filter = "brightness(2)";

    setTimeout(() => {
        christmasStar.style.filter = "";
    }, 500);
});

// Christmas surprise
const surpriseButton = document.getElementById("surpriseButton");
const surprise = document.getElementById("surprise");
const giftIcon = document.getElementById("giftIcon");

surpriseButton.addEventListener("click", () => {

    surprise.hidden = false;

    requestAnimationFrame(() => {
        surprise.classList.add("show");
    });

    giftIcon.classList.add("opened");
    giftIcon.textContent = "💝";

    surpriseButton.textContent = "Opened with love ♡";
    surpriseButton.disabled = true;

    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
