// 定数と状態変数
const clockEl = document.getElementById('clock');
const timeDisplay = document.getElementById('time-display');
const timerEl = document.getElementById('timer');
const timerDisplay = document.getElementById('timer-display');

// 時計の更新機能
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock(); // 初回即時実行

// タイマー機能 (ストップウォッチ)
let timerInterval = null;
let timerSeconds = 0;
let isTimerRunning = false;

function updateTimerDisplay() {
    const hours = String(Math.floor(timerSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((timerSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(timerSeconds % 60).padStart(2, '0');
    timerDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

function toggleTimer() {
    if (isTimerRunning) {
        // ストップ
        clearInterval(timerInterval);
        isTimerRunning = false;
        timerEl.style.borderColor = "rgba(0, 255, 0, 0.3)";
    } else {
        // スタート
        timerInterval = setInterval(() => {
            timerSeconds++;
            updateTimerDisplay();
        }, 1000);
        isTimerRunning = true;
        timerEl.style.borderColor = "#ff0000"; // 動作中は枠線を赤っぽくなど視覚フィードバック
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    timerSeconds = 0;
    updateTimerDisplay();
    timerEl.style.borderColor = "rgba(0, 255, 0, 0.3)";
}

// タイマーのイベントリスナー
timerEl.addEventListener('click', toggleTimer); // クリックで開始/停止
timerEl.addEventListener('dblclick', resetTimer); // ダブルクリックでリセット

// ドラッグ＆ドロップ機能の実装
function makeDraggable(element) {
    let isDragging = false;
    let offsetX, offsetY;

    element.addEventListener('mousedown', (e) => {
        isDragging = true;
        // マウス位置と要素の左上位置の差分を記録
        offsetX = e.clientX - element.offsetLeft;
        offsetY = e.clientY - element.offsetTop;
        element.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        // 新しい位置を計算
        let newX = e.clientX - offsetX;
        let newY = e.clientY - offsetY;

        element.style.left = `${newX}px`;
        element.style.top = `${newY}px`;
    });

    window.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            element.style.cursor = 'grab';
        }
    });
}

// リサイズ機能の実装 (マウスホイール)
function makeResizable(element) {
    element.addEventListener('wheel', (e) => {
        e.preventDefault(); // 画面スクロール防止

        // 現在のフォントサイズを取得
        const style = window.getComputedStyle(element);
        let currentSize = parseFloat(style.fontSize);

        // ホイールの回転方向でサイズ増減
        if (e.deltaY < 0) {
            currentSize *= 1.1; // 拡大
        } else {
            currentSize *= 0.9; // 縮小
        }

        // 最小・最大サイズの制限 (オプション)
        if (currentSize < 10) currentSize = 10;
        if (currentSize > 200) currentSize = 200;

        element.style.fontSize = `${currentSize}px`;
    });
}

// 各要素に機能を適用
makeDraggable(clockEl);
makeResizable(clockEl);

makeDraggable(timerEl);
makeResizable(timerEl);
