const player = document.getElementsByClassName('player')[0];
const bot = document.getElementsByClassName('bot')[0];
const food = document.getElementsByClassName('food')[0];
const scorePlayer = document.getElementsByClassName('score-player')[0];
const scoreBot = document.getElementsByClassName('score-bot')[0];
const end = document.getElementsByClassName('end')[0];
const start = document.getElementsByClassName('start')[0];
const startGame = document.getElementsByClassName('start-game')[0];
const win = document.getElementsByClassName('win')[0];
const restart = document.getElementsByClassName('restart')[0];


function randomFoodPosition() {
    const screenWidth = window.innerWidth - food.offsetWidth;
    const screenHeight = window.innerHeight - food.offsetHeight;

    const randomX = Math.floor(Math.random() * screenWidth);
    const randomY = Math.floor(Math.random() * screenHeight);

    food.style.left = randomX + "px";
    food.style.top = randomY + "px";
}
randomFoodPosition()




let scoreP = 0;
let scoreB = 0;
let x = 100;
let y = 100;
let gameOver = true;
addEventListener('keydown', function (event) {
    if (gameOver) return;
    if (event.key === 'ArrowDown' && y + 10 <= window.innerHeight - player.offsetHeight) {
        y += 10;
    }
    if (event.key === 'ArrowUp' && y - 10 >= 0) {
        y -= 10;
    }
    if (event.key === 'ArrowRight' && x + 10 <= window.innerWidth - player.offsetWidth) {
        x += 10;
    }
    if (event.key === 'ArrowLeft' && x - 10 >= 0) {
        x -= 10;
    }
    player.style.left = x + "px";
    player.style.top = y + "px";
    p1.catchFood(player, scorePlayer, false);
})



class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    catchFood(p, element, isBot) {
        const playerRect = p.getBoundingClientRect();
        const foodRect = food.getBoundingClientRect();

        if (
            playerRect.left < foodRect.right &&
            playerRect.right > foodRect.left &&
            playerRect.top < foodRect.bottom &&
            playerRect.bottom > foodRect.top
        ) {

            p.style.width = p.offsetWidth + 50 + "px";
            p.style.height = p.offsetHeight + 50 + "px";


            if (isBot) {
                scoreB++;
                element.innerHTML = `Score bot: ${scoreB}`;
                if (scoreB == 2) {
                    end.classList.add('open');
                    win.innerHTML = 'Bot Win!!';
                    b1.stopBot();
                    gameOver = true;
                }
            }
            else {
                scoreP++;
                element.innerHTML = `Score abdulrahman: ${scoreP}`;
                if (scoreP == 2) {
                    end.classList.add('open');
                    win.innerHTML = 'Abdulrahman Win!!';
                    b1.stopBot();
                    gameOver = true;
                }
            }

            randomFoodPosition();
        }
    }
}


const p1 = new Player(100, 100);


class Bot extends Player {
    constructor(x, y, bot) {
        super(x, y)
        this.bot = bot;
        this.stop = null;
    }

    movBot() {
        const botRect = this.bot.getBoundingClientRect();
        const foodRect = food.getBoundingClientRect();

        this.x = this.bot.offsetLeft;
        this.y = this.bot.offsetTop;

        const speed = 3;

        if (foodRect.left > botRect.left && this.x + speed <= window.innerWidth - this.bot.offsetWidth) {
            this.x += speed;
        }
        if (foodRect.left < botRect.left && this.x - speed >= 0) {
            this.x -= speed;
        }
        if (foodRect.top > botRect.top && this.y + speed <= window.innerHeight - this.bot.offsetHeight) {
            this.y += speed;
        }
        if (foodRect.top < botRect.top && this.y - speed >= 0) {
            this.y -= speed;
        }

        this.bot.style.left = this.x + "px";
        this.bot.style.top = this.y + "px";
        this.catchFood(this.bot, scoreBot, true);
    }


    start() {
        this.stop = setInterval(() => this.movBot(), 20)
    }

    stopBot() {
        clearInterval(this.stop)
    }
}

const b1 = new Bot(100, 300, bot);



restart.addEventListener('click', function () {
    end.classList.remove('open');
    gameOver = false;
    b1.start();
    scoreB = 0;
    scoreP = 0;

    scoreBot.innerHTML = `Score bot: 0`;
    scorePlayer.innerHTML = `Score abdulrahman: 0`;

    player.style.width = "120px";
    player.style.height = "120px";
    bot.style.width = "120px";
    bot.style.height = "120px";

    randomFoodPosition();
})

start.addEventListener('click', () => {
    startGame.classList.add('close');
    gameOver = false;
    b1.start();
})

function selectCharacter(el) {
    let chars = document.querySelectorAll(".character-img");
    chars.forEach(c => c.classList.remove("active"));
    el.classList.add("active");
    let selectedSrc = el.getElementsByClassName('character')[0].getAttribute("src");
    player.src = selectedSrc;
}

