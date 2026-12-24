const snowContainer = document.getElementById("snow");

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
