class NumberGuessingGame {
  constructor() {
    this.currentDifficulty = null;
    this.currentRange = 0;
    this.targetNumber = 0;
    this.guessCount = 0;
    this.maxScore = 1000;
    this.currentScore = 0;
    this.difficultyNames = {
      100: '簡單',
      500: '中等', 
      1000: '困難'
    };
    
    this.initializeGame();
  }

  initializeGame() {
    // 綁定事件監聽器
    this.bindEventListeners();
    
    // 顯示難度選擇畫面
    this.showScreen('difficulty-selection');
  }

  bindEventListeners() {
    // 難度選擇按鈕
    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    difficultyButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const range = parseInt(e.currentTarget.dataset.range);
        this.selectDifficulty(range);
      });
    });

    // 提交猜測
    document.getElementById('submit-guess').addEventListener('click', () => {
      this.submitGuess();
    });

    // Enter鍵提交猜測
    document.getElementById('guess-input').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.submitGuess();
      }
    });

    // 重新開始當前難度
    document.getElementById('new-game').addEventListener('click', () => {
      this.startNewGame();
    });

    // 再玩一次（同難度）
    document.getElementById('play-again').addEventListener('click', () => {
      this.startNewGame();
    });

    // 更換難度
    document.getElementById('change-difficulty').addEventListener('click', () => {
      this.showScreen('difficulty-selection');
    });
  }

  selectDifficulty(range) {
    this.currentRange = range;
    this.currentDifficulty = this.difficultyNames[range];
    
    // 更新界面顯示
    document.getElementById('current-difficulty').textContent = this.currentDifficulty;
    document.getElementById('current-range').textContent = `1 - ${range}`;
    
    this.startNewGame();
  }

  startNewGame() {
    // 重置遊戲狀態
    this.targetNumber = Math.floor(Math.random() * this.currentRange) + 1;
    this.guessCount = 0;
    this.currentScore = this.maxScore;
    
    // 重置界面
    document.getElementById('guess-count').textContent = '0';
    document.getElementById('current-score').textContent = this.maxScore;
    document.getElementById('hint-text').textContent = '請輸入您的猜測:';
    document.getElementById('guess-input').value = '';
    document.getElementById('guess-input').focus();
    
    // 顯示遊戲畫面
    this.showScreen('game-screen');
  }

  submitGuess() {
    const input = document.getElementById('guess-input');
    const guess = parseInt(input.value);
    
    // 驗證輸入
    if (isNaN(guess) || guess < 1 || guess > this.currentRange) {
      this.updateHint(`請輸入 1 到 ${this.currentRange} 之間的數字！`);
      return;
    }

    this.guessCount++;
    this.updateScore();
    this.updateGuessCount();

    if (guess === this.targetNumber) {
      // 猜對了！
      this.showWinScreen();
    } else if (guess < this.targetNumber) {
      this.updateHint('太小了！請猜一個更大的數字。');
    } else {
      this.updateHint('太大了！請猜一個更小的數字。');
    }

    // 清空輸入框並聚焦
    input.value = '';
    input.focus();
  }

  updateScore() {
    // 計分公式：基礎分數 - (猜測次數 * 懲罰分數)
    const penaltyPerGuess = Math.floor(this.maxScore / (this.currentRange / 10));
    this.currentScore = Math.max(0, this.maxScore - (this.guessCount * penaltyPerGuess));
    
    document.getElementById('current-score').textContent = this.currentScore;
  }

  updateGuessCount() {
    document.getElementById('guess-count').textContent = this.guessCount;
  }

  updateHint(message) {
    document.getElementById('hint-text').textContent = message;
    
    // 添加動畫效果
    const hintElement = document.getElementById('hint-text');
    hintElement.style.animation = 'none';
    hintElement.offsetHeight; // 觸發重繪
    hintElement.style.animation = 'pulse 0.5s ease-in-out';
  }

  showWinScreen() {
    // 更新結果畫面的數據
    document.getElementById('final-answer').textContent = this.targetNumber;
    document.getElementById('final-guess-count').textContent = this.guessCount;
    document.getElementById('final-score').textContent = this.currentScore;
    
    // 顯示結果畫面
    this.showScreen('result-screen');
  }

  showScreen(screenId) {
    // 隱藏所有畫面
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
      screen.classList.add('hidden');
    });
    
    // 顯示指定畫面
    document.getElementById(screenId).classList.remove('hidden');
  }
}

// 當頁面載入完成時開始遊戲
document.addEventListener('DOMContentLoaded', () => {
  new NumberGuessingGame();
});