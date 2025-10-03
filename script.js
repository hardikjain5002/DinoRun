let score = 0;
cross = true;
let gameOverFlag = false; // NEW FLAG

let jumpSound = new Audio('jump.mp3'); // Jump sound
audio = new Audio('music.mp3');
audio.loop = true; // background music loops

audiogo = new Audio('gameover.mp3');
gameStarted = false;

document.onkeydown = function (e) {
    // Start background music on first key press
    if (!gameStarted) {
        audio.play();
        gameStarted = true;
    }

    // Stop controls if game over
    if (gameOverFlag) return;

    console.log("Key code is:", e.key)
    if (e.key === "ArrowUp") {
        dino = document.querySelector('.dino');
      // play jump sound
    jumpSound.currentTime = 0; // reset so it plays even if pressed repeatedly
    jumpSound.play();

// Reset animation (important for fast key presses)
    dino.classList.remove('animateDino');
    void dino.offsetWidth; // reflow trick
        dino.classList.add('animateDino');
        
        setTimeout(() => {
         
            dino.classList.remove('animateDino')
        }, 700);
    }
    if (e.key === "ArrowRight") {
        dino = document.querySelector('.dino');
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = dinoX + 112 + "px";  // apne space mai aage badskae 
    }
    if (e.key === "ArrowLeft") {
        dino = document.querySelector('.dino');
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = (dinoX - 112) + "px";  // apne space mai aage badskae 
    }

}

setInterval(() => {
    if (gameOverFlag) return; // stop checking after game over
    dino = document.querySelector('.dino');
    gameOver = document.querySelector('.gameOver');
    obstacle = document.querySelector('.obstacle');

    dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
    dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('top'));

    ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));
    oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'));

    offsetX = Math.abs(dx - ox);
    offsetY = Math.abs(dy - oy);
    //console.log( offsetX,offsetY )
    if (offsetX < 73 && offsetY < 52) {

        gameOver.innerHTML = "Game Over-Reload to Play again";
        obstacle.classList.remove('obstacleAni')
        audiogo.play();
        setTimeout(() => {
            audiogo.pause();
        }, 1000);
        audio.pause();
        gameOverFlag = true; // stop scoring
    }
    else if (offsetX < 145 && cross) {
        score += 1;
        updateScore(score);
        cross = false;
        setTimeout(() => {
            cross = true;
        }, 1000);
        // 1s badd score  cross true hogabadega 1 cross ke badd
        setTimeout(() => {

            aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
            newDur = aniDur - 0.1;
            obstacle.style.animationDuration = newDur + 's';
            console.log('new animation duration', newDur)
        }, 500);


    }

}, 10);



function updateScore(score) {
    scoreCont.innerHTML = "Your Score:" + score;
}