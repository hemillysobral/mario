cconst mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const cloud = document.querySelector('.cloud');
const gameOverScreen = document.querySelector('.game-over');
const restartButton = document.querySelector('.restart');
const jumpBtn = document.querySelector('.jump-btn');
const startBtn = document.getElementById('start-btn');
const startScreen = document.querySelector('.start-screen');
const gameBoard = document.querySelector('.game-board');
const scoreDisplay = document.querySelector('.score');

const jumpSound = document.getElementById('jump-sound');
const gameOverSound = document.getElementById('game-over-sound');

let loop;
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
let pipeSpeed = 1.5; // segundos para atravessar a tela (vai diminuir para aumentar velocidade)
let isGameRunning = false;

scoreDisplay.textContent = `Pontuação: 0 | Recorde: ${highScore}`;

const updateScore = () => {
    scoreDisplay.textContent = `Pontuação: ${score} | Recorde: ${highScore}`;
};

const jump = () => {
    if (!isGameRunning) return;

    // Evita pular se já estiver pulando
    if (mario.classList.contains('jump')) return;

    jumpSound.pause();
    jumpSound.currentTime = 0;
    jumpSound.play();

    mario.classList.add('jump');
    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

const startGame = () => {
    score = 0;
    pipeSpeed = 1.5;
    isGameRunning = true;
    updateScore();

    // Resetar elementos
    mario.src = 'imagens/mario.gif';
    mario.style.width = '130px';
    mario.style.marginLeft = '';
    mario.style.bottom = '0px';
    mario.style.animation = '';

    pipe.style.animation = `pipe-move ${pipeSpeed}s linear infinite`;
    pipe.style.right = '-80px';

    cloud.style.animation = 'cloud-move 20s linear infinite';

    gameOverScreen.classList.add('hidden');
    startScreen.classList.add('hidden');
    gameBoard.classList.remove('hidden');

    if(loop) clearInterval(loop);

    loop = setInterval(() => {
        // Obtem posições atuais (bbox simples)
        const pipeRect = pipe.getBoundingClientRect();
        const marioRect = mario.getBoundingClientRect();

        // Detectar colisão bbox simples
        if (
            pipeRect.left < marioRect.right &&
            pipeRect.right > marioRect.left &&
            pipeRect.bottom > marioRect.top + 10 // margem para ajustar colisão vertical
        ) {
            gameOver();
        } else {
            // Incrementa a pontuação a cada 100ms sobrevivida
            score++;
            updateScore();

            // Aumenta velocidade a cada 100 pontos
            if (score % 100 === 0) {
                pipeSpeed *= 0.95; // aumenta a velocidade
                pipe.style.animationDuration = `${pipeSpeed}s`;
            }
        }
    }, 100);
};

const gameOver = () => {
    isGameRunning = false;

    pipe.style.animationPlayState = 'paused';
    cloud.style.animationPlayState = 'paused';
    mario.style.animationPlayState = 'paused';

    mario.src = 'imagens/game-over.png';
    mario.style.width = '70px';
    mario.style.marginLeft = '35px';

    gameOverSound.pause();
    gameOverSound.currentTime = 0;
    gameOverSound.play();

    gameOverScreen.classList.remove('hidden');

    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
    }
    updateScore();

    clearInterval(loop);
};

const restart = () => {
    startGame();
};

// Event Listeners
document.addEventListener('keydown', e => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
    }
});

document.addEventListener('touchstart', e => {
    jump();
});

jumpBtn.addEventListener('click', jump);
restartButton.addEventListener('click', restart);
startBtn.addEventListener('click', startGame);
