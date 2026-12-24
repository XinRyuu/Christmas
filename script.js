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
/* Surprise hint */
.surprise-hint {
    margin-top: 30px;
    text-align: center;
    animation: hintFadeIn 1.5s ease forwards;
}

.hint-title {
    color: #f8dca5;
    font-family: 'Playfair Display', serif;
    font-size: 16px;
    margin-bottom: 8px;
}

.hint-subtitle {
    color: #c5cce0;
    font-size: 12px;
    letter-spacing: 0.5px;
    opacity: 0.85;
}

/* Surprise button */
.surprise-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 15px;
    padding: 13px 25px;
    background: transparent;
    border: 1px solid #d9bd83;
    border-radius: 30px;
    color: #f8dca5;
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    letter-spacing: 1px;
    cursor: pointer;
    opacity: 1;
    visibility: visible;
    animation: gentleFloat 2s ease-in-out infinite;
    transition: all 0.3s ease;
}

.surprise-button:hover {
    background: rgba(217, 189, 131, 0.15);
    box-shadow: 0 0 20px rgba(217, 189, 131, 0.2);
    transform: translateY(-3px);
}

.surprise-button:disabled {
    animation: none;
    cursor: default;
}

.button-arrow {
    display: inline-block;
    animation: arrowBounce 1s ease-in-out infinite;
}

@keyframes gentleFloat {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}

@keyframes arrowBounce {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(4px);
    }
}

@keyframes hintFadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Surprise hint */
.surprise-hint {
    margin-top: 30px;
    text-align: center;
    animation: hintFadeIn 1.5s ease forwards;
}

.hint-title {
    color: #f8dca5;
    font-family: 'Playfair Display', serif;
    font-size: 16px;
    margin-bottom: 8px;
}

.hint-subtitle {
    color: #c5cce0;
    font-size: 12px;
    letter-spacing: 0.5px;
    opacity: 0.85;
}

/* Surprise button */
.surprise-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 15px;
    padding: 13px 25px;
    background: transparent;
    border: 1px solid #d9bd83;
    border-radius: 30px;
    color: #f8dca5;
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    letter-spacing: 1px;
    cursor: pointer;
    opacity: 1;
    visibility: visible;
    animation: gentleFloat 2s ease-in-out infinite;
    transition: all 0.3s ease;
}

.surprise-button:hover {
    background: rgba(217, 189, 131, 0.15);
    box-shadow: 0 0 20px rgba(217, 189, 131, 0.2);
    transform: translateY(-3px);
}

.surprise-button:disabled {
    animation: none;
    cursor: default;
}

.button-arrow {
    display: inline-block;
    animation: arrowBounce 1s ease-in-out infinite;
}

@keyframes gentleFloat {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}

@keyframes arrowBounce {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(4px);
    }
}

@keyframes hintFadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
