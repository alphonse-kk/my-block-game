const canvas = document.querySelector('#myCanvas');
const ctx = canvas.getContext('2d');
let isGameOver = false;
let isGameClear = false;
let score = 0;
let isPaused = true;
let isCountingDown = false;
let screen = `menuScreen`;

//canvasのサイズをウィンドウに合わせる//
if (window.innerWidth*5===window.innerHeight*8) {
    canvas.height = window.innerHeight*0.8;
    canvas.width = window.innerWidth*0.8;
}else if (window.innerWidth*5>window.innerHeight*8) {
    canvas.height = window.innerHeight*0.5;
    canvas.width =  window.innerHeight*0.8;
}else{
    canvas.height = window.innerWidth*0.5;
    canvas.width = window.innerWidth*0.8;
}

//初期設定//
//paddleの詳細//
const paddleWidth = canvas.width/8;
const paddleHeight = canvas.height/50;
let paddleX = (canvas.width-paddleWidth)/2;//初期位置
let paddleY = canvas.height/5*4;
let paddleSpeed = canvas.width/8*3;
    
//ballの詳細//
const ballRadius = canvas.height/50;
let ballX = canvas.width/2;
let ballY = canvas.height/5*4 - ballRadius;
let ballSpeedX = canvas.width/8*2;
let ballSpeedY = -canvas.height/5*2;
    
//blockの詳細//
const blockRowCount = 3;
const blockColumnCount = 7;
const blockWidth = canvas.width/10;
const blockHeight = canvas.height/25;
const blockPadding = canvas.width/40;
const blockOffsetTop = canvas.height/10;
const blockOffsetLeft = canvas.width/80*5;
    
//blockの配列を作る//
let blocks = [];
for(let c=0; c<blockColumnCount; c++){
    blocks[c] = [];
    for(let r=0; r<blockRowCount; r++){
        blocks[c][r] = { x: 0, y: 0, status: 1 };
    }
}


//menuの表示//
function showMenu() {
    document.querySelector('#menuScreen').style.display = 'flex';
    screen = `menuScreen`;
    isPaused = true;
}
//gameoverの表示//
function showGameOver() {
    document.querySelector('#gameOverScreen').style.display = 'flex';
    screen = `gameOverScreen`;
    isPaused = true;
}
//gameclearの表示//
function showGameclear() {
    document.querySelector('#gameClearScreen').style.display = 'flex';
    screen = `gameClearScreen`;
    isPaused = true;
}
//ゲームのリセット//
function gameReset() {
    lasttime = 0;
    score = 0;
    isGameClear = false;
    isGameOver = false;
    //paddleの詳細//
    paddleX = (canvas.width-paddleWidth)/2;//初期位置
    paddleY = canvas.height/5*4;
    paddleSpeed = canvas.width/8*3;
    
    //ballの詳細//
    ballX = canvas.width/2;
    ballY = canvas.height/2;
    ballSpeedX = canvas.width/8*2;
    ballSpeedY = -canvas.height/5*2;
    
    //blockの配列を作る//
    blocks = [];
    for(let c=0; c<blockColumnCount; c++){
        blocks[c] = [];
        for(let r=0; r<blockRowCount; r++){
            blocks[c][r] = { x: 0, y: 0, status: 1 };
        }
    }
}
//カウントダウンの表示//
function countDown(count) {
    isCountingDown = true;
    document.querySelector('#countdownScreen').style.display = 'flex';
    const countdownScreen = document.querySelector('#countdownScreen');
    const countdownText = document.querySelector('#countdownText');
    countdownText.textContent = count;
    let timmer = setInterval(() => {
        count--;
        if(count > 0){
            countdownText.textContent = count;
        }else{
            clearInterval(timmer);
            countdownScreen.style.display = 'none';
            isPaused = false;
            isCountingDown = false;
            lasttime = 0;
        }
},1000);
}

showMenu();

//スタートボタンのイベントリスナー//
document.querySelector('#startButton').addEventListener('click', () => {
    document.querySelector('#menuScreen').style.display = 'none';
    document.querySelector('#continueButton').style.display = 'none';
    gameReset();
    requestAnimationFrame(draw);
    screen = `gameScreen`;
    countDown(3);
});
//続きからボタンのイベントリスナー//
document.querySelector('#continueButton').addEventListener('click', () => {
    document.querySelector('#menuScreen').style.display = 'none';
    requestAnimationFrame(draw);
    screen = `gameScreen`;
    countDown(3);
});
//メニューボタンのイベントリスナー//
document.querySelectorAll('.backToMenuButton').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('#gameOverScreen').style.display = 'none';
        document.querySelector('#gameClearScreen').style.display = 'none';
        document.querySelector('#continueButton').style.display = 'none';
        document.querySelector('#settingScreen').style.display = 'none';
        showMenu();
        gameReset();
});
});
//設定ボタンのイベントリスナー//
document.querySelector('#settingButton').addEventListener('click', () => {
        document.querySelector('#menuScreen').style.display = 'none';
        document.querySelector('#languageScreen').style.display = 'none';
        document.querySelector('#settingScreen').style.display = 'flex';
});
document.querySelector('#backToSettingButton').addEventListener('click', () => {
    document.querySelector('#languageScreen').style.display = 'none';
    document.querySelector('#settingScreen').style.display = 'flex';
});
//言語ボタンのイベントリスナー//
document.querySelector('#languageButton').addEventListener('click', () => {
    document.querySelector('#settingScreen').style.display = 'none';
    document.querySelector('#languageScreen').style.display = 'flex';
});
//言語選択のイベントリスナー//
document.querySelectorAll('.languageSelect').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('#languageScreen').style.display = 'none';
        showMenu();
        if(button.id === 'japaneseButton'){
            document.title = 'ブロック崩し';
            document.querySelector('#gameName').textContent = 'ブロック崩し';
            document.querySelector('#startButton').textContent = 'スタート';
            document.querySelector('#continueButton').textContent = '続きから';
            document.querySelector('#languageButton').textContent = '言語';
            document.querySelector('#backToSettingButton').textContent = '設定に戻る';
            document.querySelector('#settingButton').textContent = '設定';
            document.querySelectorAll(`.backToMenuButton`).forEach(button => {
                button.textContent = 'メニューに戻る';
            });
            document.querySelector('#settingText').textContent = '設定';
            document.querySelector('#languageText').textContent = '言語';
            document.querySelector('#japaneseButton').textContent = '日本語';
            document.querySelector('#englishButton').textContent = '英語';
            document.querySelector('#gameClearText').textContent = 'ゲームクリア';
            document.querySelector('#gameOverText').textContent = 'ゲームオーバー';
        }
        if(button.id === 'englishButton'){
            document.title = 'Block Breaker';
            document.querySelector('#gameName').textContent = 'Block Breaker';
            document.querySelector('#startButton').textContent = 'Start';
            document.querySelector('#continueButton').textContent = 'Continue';
            document.querySelector('#languageButton').textContent = 'Language';
            document.querySelector('#backToSettingButton').textContent = 'Back to Settings';
            document.querySelector('#settingButton').textContent = 'Settings';
            document.querySelectorAll(`.backToMenuButton`).forEach(button => {
                button.textContent = 'Back to menu';
            });
            document.querySelector('#settingText').textContent = 'Settings';
            document.querySelector('#languageText').textContent = 'Language';
            document.querySelector('#japaneseButton').textContent = 'Japanese';
            document.querySelector('#englishButton').textContent = 'English';
            document.querySelector('#gameClearText').textContent = 'Game Clear';
            document.querySelector('#gameOverText').textContent = 'Game Over';
        }
    });
});

//タブの切り替えでゲームが止るようにする//
document.addEventListener('visibilitychange', () => {
    if(screen === `gameScreen` && !isCountingDown){
        if (document.hidden) {
            isPaused = true;
        } else {
            showMenu();
            document.querySelector('#continueButton').style.display = 'block';
            lasttime = 0;
        }
    }
});
//spaceキーで一時停止//
document.addEventListener('keydown', (e) => {
    if(e.key === ' '){
        if(screen === `gameScreen` && !isCountingDown){
            document.querySelector(`#countdownScreen`).style.display = 'none'
            isPaused = true;
            showMenu();
            document.querySelector('#continueButton').style.display = 'block';
            lasttime = 0;
        }
    }
});

//keyの判定//
let rightPressed = false;
let leftPressed = false;

//keyが押されたときのイベントリスナー//
document.addEventListener(`keydown`, (e)=>{
    console.log(e.key);
    if(e.key === `Right` || e.key === `ArrowRight`)rightPressed = true;
    if(e.key === `Left` || e.key === `ArrowLeft`)leftPressed = true;
})

document.addEventListener(`keyup`, (e)=>{
    if(e.key === `Right` || e.key === `ArrowRight`)rightPressed = false;
    if(e.key === `Left` || e.key === `ArrowLeft`)leftPressed = false;
})

//関数//
//blockを作る//
function drawBlocks() {
for (let c = 0; c < blockColumnCount; c++) {
    for (let r = 0; r < blockRowCount; r++) {
        if (blocks[c][r].status === 1) {
            // ブロックの座標を計算
            let blockX = (c * (blockWidth + blockPadding)) + blockOffsetLeft;
            let blockY = (r * (blockHeight + blockPadding)) + blockOffsetTop;
            blocks[c][r].x = blockX;
            blocks[c][r].y = blockY;
            ctx.beginPath();
            ctx.rect(blockX, blockY, blockWidth, blockHeight);
            ctx.fillStyle = "#0095DD"; // ブロックの色
            ctx.fill();
            ctx.closePath();
            }
        }
    }
}
//paddleを作る//
function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, paddleY, paddleWidth, paddleHeight);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.closePath();
}
//ballを作る//
function drawBall() {
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.closePath();
}
//paddleの移動//
function updatePaddle(dt) {
    if(rightPressed && paddleX < canvas.width - paddleWidth){
        paddleX += paddleSpeed*dt;
    }
    if(leftPressed && paddleX > 0){
        paddleX -= paddleSpeed*dt;
    }
}
//ballの移動と衝突の処理//
function updateBall(dt) {
        //ballの移動//
        ballX += ballSpeedX * dt;
        ballY += ballSpeedY * dt;
    
        //ballの跳ね返り//
        //左右の壁//
        if(ballX + ballRadius > canvas.width ){
            ballSpeedX = -ballSpeedX;
            ballX = canvas.width - ballRadius;
        }else if(ballX - ballRadius < 0){
            ballSpeedX = -ballSpeedX;
            ballX = ballRadius;
        }
        //上の壁//
        if(ballY - ballRadius < 0){
            ballSpeedY = -ballSpeedY;
            ballY = ballRadius;
        }
        //paddleとの衝突//
        if(ballY + ballRadius > paddleY && ballY - ballRadius < paddleY + paddleHeight){
            if(ballX > paddleX && ballX < paddleX + paddleWidth){
                if(ballY < paddleY){
                    ballSpeedY = -Math.abs(ballSpeedY);
                    ballY = paddleY - ballRadius;
                }else{
                    ballSpeedX = -ballSpeedX;
                    if(ballX < paddleX + paddleWidth / 2){
                        ballX = paddleX - ballRadius;
                }else{
                        ballX = paddleX + paddleWidth + ballRadius;
                    }
               }
            }
        }
        //blockとの衝突//
        for(let c=0; c<blockColumnCount; c++){
            for(let r=0; r<blockRowCount; r++){
                let b = blocks[c][r];
                if(b.status === 1){
                    if(ballX+ballRadius > b.x && ballX-ballRadius < b.x + blockWidth && ballY+ballRadius > b.y && ballY-ballRadius < b.y + blockHeight){
                        let overX = Math.min(ballX + ballRadius - b.x, b.x + blockWidth - (ballX - ballRadius));
                        let overY = Math.min(ballY + ballRadius - b.y, b.y + blockHeight - (ballY - ballRadius));
                        if(overX > overY){
                            ballSpeedY = -ballSpeedY;
                            if(ballY < b.y){
                                ballY = b.y - ballRadius;
                            }else{
                                ballY = b.y + blockHeight + ballRadius;
                            }
                        }else if(overX < overY){
                            ballSpeedX = -ballSpeedX;
                            if(ballX < b.x){
                                ballX = b.x - ballRadius;
                            }else{
                                ballX = b.x + blockWidth + ballRadius;
                            }
                        }else{
                            ballSpeedX = -ballSpeedX;
                            ballSpeedY = -ballSpeedY;
                            if(ballX < b.x){
                                ballX = b.x - ballRadius;
                            }else{
                                ballX = b.x + blockWidth + ballRadius;
                            }
                            if(ballY < b.y){
                                ballY = b.y - ballRadius;
                            }else{
                                ballY = b.y + blockHeight + ballRadius;
                            }
                        }
                        b.status = 0;
                        score += 1;
                        if(score === blockRowCount * blockColumnCount){
                            isGameClear = true;
                        }
                        return;
                    }
               }
            }
        }
        //ゲームオーバーの処理//
        if(ballY + ballRadius > canvas.height){
                isGameOver = true;
            }
}

let lasttime = 0;
function draw (timestamp) {
    if (isPaused) {
        //1度リセットする//
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        drawBlocks();
        drawBall();
        drawPaddle()
        requestAnimationFrame(draw);
        return;
    }
    if (!lasttime) {
        lasttime = timestamp;
        requestAnimationFrame(draw);
        return;
    }
    if (isGameOver){
        showGameOver();
        return
    }

    //1度リセットする//
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    //更新速度を計算//
    let deltatime =(timestamp - lasttime) / 1000;//秒に変換
    lasttime = timestamp;

    if (isGameClear){
        drawBlocks();
        drawBall();
        drawPaddle();
        updateBall(deltatime);
        showGameclear();
        return;
    }


    drawBlocks();
    drawPaddle();
    drawBall();
    updatePaddle(deltatime);
    updateBall(deltatime);


    requestAnimationFrame(draw);
}