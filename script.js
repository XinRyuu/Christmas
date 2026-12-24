* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    overflow-x: hidden;
    background: radial-gradient(
        ellipse at top,
        #1b3150 0%,
        #0b1728 65%,
        #060d18 100%
    );
    color: #f8eee0;
    font-family: 'Playfair Display', serif;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    padding: 40px 0 65px;
}

.christmas-scene {
    text-align: center;
    width: 90%;
    max-width: 650px;
    padding: 40px 20px;
    z-index: 2;
    animation: appear 2s ease forwards;
}

.subtitle {
    color: #c7bda9;
    font-size: 12px;
    letter-spacing: 5px;
    text-transform: uppercase;
    margin-bottom: 20px;
    opacity: 0;
    animation: appear 2s ease 0.5s forwards;
}

.tree {
    position: relative;
    width: 180px;
    height: 210px;
    margin: 0 auto 20px;
    animation: float 4s ease-in-out infinite;
}

.star {
    position: absolute;
    top: -15px;
    left: 50%;
    transform: translateX(-50%);
    color: #f8d98b;
    font-size: 35px;
    text-shadow: 0 0 15px #f8d98b, 0 0 30px #f8d98b;
    animation: twinkle 2s infinite alternate;
    z-index: 3;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.star:hover {
    transform: translateX(-50%) scale(1.3);
}

.star:active {
    transform: translateX(-50%) scale(0.85);
}

.tree-part {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: solid transparent;
    border-right: solid transparent;
    border-bottom: solid #1c654d;
}

.tree-top {
    top: 20px;
    border-left-width: 40px;
    border-right-width: 40px;
    border-bottom-width: 65px;
}

.tree-middle {
    top: 55px;
    border-left-width: 60px;
    border-right-width: 60px;
    border-bottom-width: 85px;
}

.tree-bottom {
    top: 95px;
    border-left-width: 80px;
    border-right-width: 80px;
    border-bottom-width: 100px;
}

.trunk {
    position: absolute;
    top: 185px;
    left: 50%;
    transform: translateX(-50%);
    width: 25px;
    height: 30px;
    background: #70452f;
}

.light {
    position: absolute;
    width: 8px;
    height: 8px;
    background: #ffe6a3;
    border-radius: 50%;
    box-shadow: 0 0 10px 3px #ffe6a3;
    animation: twinkle 1.5s infinite alternate;
}

.light-1 { top: 65px; left: 75px; }
.light-2 { top: 100px; left: 110px; animation-delay: 0.5s; }
.light-3 { top: 125px; left: 65px; animation-delay: 1s; }
.light-4 { top: 150px; left: 125px; animation-delay: 0.3s; }
.light-5 { top: 165px; left: 80px; animation-delay: 0.8s; }
.light-6 { top: 90px; left: 55px; animation-delay: 1.2s; }

h1 {
    font-family: 'Great Vibes', cursive;
    font-size: clamp(48px, 10vw, 75px);
    font-weight: normal;
    color: #f8dca5;
    text-shadow: 0 0 20px rgba(248, 220, 165, 0.3);
    margin-top: 10px;
    opacity: 0;
    animation: appear 2s ease 1s forwards;
}

.name {
    font-family: 'Great Vibes', cursive;
    font-size: 38px;
    color: #fff0d2;
    margin-top: 5px;
    opacity: 0;
    animation: appear 2s ease 1.5s forwards;
}

.separator {
    color: #e7c98e;
    font-size: 20px;
    margin: 20px 0;
    opacity: 0;
    animation: appear 2s ease 2s forwards;
}

.message {
    font-size: 15px;
    line-height: 2;
    color: #d6d9df;
    max-width: 440px;
    margin: 0 auto 18px;
    opacity: 0;
    animation: appear 2s ease 2.5s forwards;
}

.ending {
    font-size: 14px;
    line-height: 1.8;
    color: #c7bda9;
    margin-top: 25px;
    opacity: 0;
    animation: appear 2s ease 3s forwards;
}

.love-message {
    font-family: 'Great Vibes', cursive;
    font-size: 32px;
    color: #f4d5a0;
    margin-top: 28px;
    margin-bottom: 10px;
    text-shadow: 0 0 15px rgba(244, 213, 160, 0.4);
    opacity: 0;
    animation: appear 2s ease 3.5s forwards,
               twinkle 3s 5.5s infinite alternate;
}

.signature {
    font-size: 13px;
    color: #c7bda9;
    margin-top: 20px;
    letter-spacing: 1px;
    opacity: 0;
    animation: appear 2s ease 4s forwards;
}

/* Surprise button */

.surprise-button {
    margin-top: 28px;
    padding: 13px 25px;
    background: transparent;
    border: 1px solid #d9bd83;
    border-radius: 30px;
    color: #f8dca5;
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    animation: appear 2s ease 4.5s forwards;
}

.surprise-button:hover {
    background: #d9bd83;
    color: #0b1728;
    box-shadow: 0 0 20px rgba(248, 220, 165, 0.35);
    transform: translateY(-3px);
}

/* Surprise reveal */

.surprise[hidden] {
    display: none;
}

.surprise {
    margin: 35px auto 10px;
    max-width: 430px;
    opacity: 0;
    transform: translateY(20px);
}

.surprise.show {
    animation: surpriseAppear 1.5s ease forwards;
}

.gift-icon {
    font-size: 65px;
    margin-bottom: 20px;
    display: inline-block;
    animation: giftBounce 1s ease;
}

.gift-icon.opened {
    animation: giftOpen 0.8s ease forwards;
}

.surprise-message {
    color: #f1dfc4;
    font-size: 14px;
    line-height: 2;
    white-space: pre-line;
}

.surprise-signature {
    font-family: 'Great Vibes', cursive;
    color: #f8dca5;
    font-size: 29px;
    margin-top: 20px;
}

/* Snow and sparkles */

footer {
    position: absolute;
    bottom: 20px;
    font-size: 9px;
    letter-spacing: 3px;
    color: rgba(255, 255, 255, 0.35);
    z-index: 2;
    text-align: center;
}

.snow-container,
.sparkle-container {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 1;
}

.snowflake {
    position: absolute;
    top: -20px;
    color: white;
    user-select: none;
    animation: snowfall linear forwards;
}

.sparkle {
    position: absolute;
    color: #ffe6a3;
    font-size: 16px;
    animation: sparkleBurst 1.2s ease-out forwards;
}

@keyframes snowfall {
    to {
        transform: translateY(110vh) rotate(360deg);
    }
}

@keyframes twinkle {
    from {
        opacity: 0.5;
        filter: brightness(0.8);
    }
    to {
        opacity: 1;
        filter: brightness(1.5);
    }
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
}

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes sparkleBurst {
    0% {
        opacity: 1;
        transform: translate(0, 0) scale(0.3);
    }
    100% {
        opacity: 0;
        transform: translate(var(--move-x), var(--move-y)) scale(1.5);
    }
}

@keyframes surpriseAppear {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes giftBounce {
    0% { transform: scale(0.5); }
    60% { transform: scale(1.2); }
    100% { transform: scale(1); }
}

@keyframes giftOpen {
    0% { transform: scale(1) rotate(0); }
    50% { transform: scale(1.3) rotate(-12deg); }
    100% { transform: scale(1.1) rotate(0); }
}

@media (max-width: 480px) {
    .christmas-scene {
        padding: 15px;
    }

    .tree {
        transform: scale(0.85);
        margin-bottom: 5px;
    }

    .message {
        font-size: 13px;
    }

    .love-message {
        font-size: 28px;
    }

    .surprise-message {
        font-size: 13px;
    }

    footer {
        font-size: 8px;
        letter-spacing: 2px;
    }
}
