const names = ["Alef" ,"Bet" ,"Gimel" ,"Dalet" ,"He" ,"vav" ,"Zayin" ,"Chet" ,"Tet"
    ,"Yod" ,"Kaf" ,"Final Kaf" ,"Lamed" ,"Mem" ,"Nun" ,"Samech" ,"Ayin" ,"Pe" ,"Tsadi" ,"Qof" ,"Resh" ,"Shin"
    ,"Tav" ,"Final Mem" ,"Final Nun" ,"Final Pe" ,"Final Tsadi" ,"Sin" ,"Fe" , "Final Fe" , "Khaf" , "Final Khaf" , "Vet"
    ];
    let remainingNames = [...names];
    let correctCount = 0;
    let incorrectCount = 0;
    let timer = 0;
    let interval;
    
    const playButton = document.getElementById('playButton');
    const resetButton = document.getElementById('resetButton');
    const gameDiv = document.getElementById('game');
    const nameDisplay = document.getElementById('nameDisplay');
    const images = document.querySelectorAll('.playerImage');
    const correctCountDisplay = document.getElementById('correctCount');
    const incorrectCountDisplay = document.getElementById('incorrectCount');
    const timerDisplay = document.getElementById('timer');
    const correctSound = document.getElementById('correctSound');
    const incorrectSound = document.getElementById('incorrectSound');


document.getElementById("startImage").addEventListener("click", function () {
  document.getElementById("splashScreen").style.display = "none";
  startGame(); // Start the game immediately
});


    
    // NEW: Get the popup element
    const incorrectPopup = document.getElementById('incorrectPopup');

    playButton.addEventListener('click', startGame);
    resetButton.addEventListener('click', resetGame);
    images.forEach(img => img.addEventListener('click', checkAnswer));
    
    function startGame() {
        playButton.classList.add('hidden');
        gameDiv.classList.remove('hidden');
        resetButton.classList.remove('hidden');
        correctCount = 0;
        incorrectCount = 0;
        timer = 0;
        remainingNames = [...names];
        correctCountDisplay.textContent = correctCount;
        incorrectCountDisplay.textContent = incorrectCount;
        
        updateTimerDisplay();
        displayNextName();
        interval = setInterval(() => {
            timer++;
            updateTimerDisplay();
        }, 1000);
    }
    
    function resetGame() {
        clearInterval(interval);
        playButton.classList.remove('hidden');
        gameDiv.classList.add('hidden');
        resetButton.classList.add('hidden');
        correctCountDisplay.textContent = '0';
        incorrectCountDisplay.textContent = '0';
        timerDisplay.textContent = '00:00';
    }
    
    function displayNextName() {
        if (remainingNames.length === 0) {
            clearInterval(interval);
            alert('Game over!');
            return;
        }
        const randomIndex = Math.floor(Math.random() * remainingNames.length);
        nameDisplay.textContent = remainingNames[randomIndex];
    }

    function checkAnswer(event) {
        const selectedName = event.target.dataset.name;
        const currentName = nameDisplay.textContent;

        if (selectedName === currentName) {
            correctCount++;
            correctCountDisplay.textContent = correctCount;
            remainingNames = remainingNames.filter(name => name !== currentName);
            displayNextName();
            correctSound.play();
            
            // Show the firework GIF
            const fireworkContainer = document.getElementById('fireworkContainer');
            fireworkContainer.classList.remove('hidden2');
            setTimeout(() => {
                fireworkContainer.classList.add('hidden2');
            }, 2000);

        } else {
            // INCORRECT LOGIC
            incorrectCount++;
            incorrectCountDisplay.textContent = incorrectCount;
            incorrectSound.play();

            // NEW: Show large "Incorrect" popup
            incorrectPopup.classList.remove('hidden');
            
            // Hide it after 1 second
            setTimeout(() => {
                incorrectPopup.classList.add('hidden');
            }, 1000);
        }
    }
    
    function updateTimerDisplay() {
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        timerDisplay.textContent = `${pad(minutes)}:${pad(seconds)}`;
    }
    
    function pad(num) {
        return num < 10 ? '0' + num : num;
    }
