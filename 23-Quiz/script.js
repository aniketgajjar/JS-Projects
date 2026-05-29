
        const quizData = [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which ocean is the largest?",
                options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                correct: 3
            },
            {
                question: "What year did World War II end?",
                options: ["1944", "1945", "1946", "1947"],
                correct: 1
            },
            {
                question: "What is the fastest land animal?",
                options: ["Lion", "Cheetah", "Leopard", "Gazelle"],
                correct: 1
            },
            {
                question: "Which element has the atomic number 1?",
                options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
                correct: 1
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                correct: 1
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let selectedOption = null;
        let timer = 30;
        let timerInterval;

        function startQuiz() {
            document.getElementById('welcomeScreen').style.display = 'none';
            document.getElementById('quizContainer').style.display = 'block';
            showQuestion();
            startTimer();
        }

        function showQuestion() {
            const question = quizData[currentQuestion];
            document.getElementById('questionText').textContent = question.question;
            document.getElementById('questionCounter').textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option';
                optionElement.textContent = option;
                optionElement.onclick = () => selectOption(index);
                optionsContainer.appendChild(optionElement);
            });
            
            updateProgress();
            resetTimer();
            document.getElementById('nextBtn').classList.remove('enabled');
            selectedOption = null;
        }

        function selectOption(index) {
            if (selectedOption !== null) return;
            
            selectedOption = index;
            const options = document.querySelectorAll('.option');
            const correctAnswer = quizData[currentQuestion].correct;
            
            options.forEach((option, i) => {
                option.onclick = null;
                if (i === correctAnswer) {
                    option.classList.add('correct');
                } else if (i === selectedOption) {
                    option.classList.add('incorrect');
                }
            });
            
            if (selectedOption === correctAnswer) {
                score++;
            }
            
            document.getElementById('nextBtn').classList.add('enabled');
            clearInterval(timerInterval);
            
            setTimeout(() => {
                if (currentQuestion < quizData.length - 1) {
                    // Auto-advance after showing results
                    nextQuestion();
                } else {
                    showResults();
                }
            }, 1500);
        }

        function nextQuestion() {
            currentQuestion++;
            if (currentQuestion < quizData.length) {
                showQuestion();
                startTimer();
            } else {
                showResults();
            }
        }

        function showResults() {
            clearInterval(timerInterval);
            document.getElementById('quizContainer').style.display = 'none';
            document.getElementById('resultsContainer').style.display = 'block';
            
            const percentage = Math.round((score / quizData.length) * 100);
            document.getElementById('scoreText').textContent = `${percentage}%`;
            
            let message = '';
            if (percentage >= 90) {
                message = 'Excellent! You\'re a quiz master!';
            } else if (percentage >= 70) {
                message = 'Great job! Well done!';
            } else if (percentage >= 50) {
                message = 'Good effort! Keep learning!';
            } else {
                message = 'Keep practicing! You\'ll do better next time!';
            }
            
            document.getElementById('resultMessage').textContent = `${message} You scored ${score} out of ${quizData.length} questions correctly.`;
        }

        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            selectedOption = null;
            document.getElementById('resultsContainer').style.display = 'none';
            document.getElementById('welcomeScreen').style.display = 'block';
        }

        function updateProgress() {
            const progress = ((currentQuestion + 1) / quizData.length) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
        }

        function startTimer() {
            timer = 30;
            updateTimerDisplay();
            timerInterval = setInterval(() => {
                timer--;
                updateTimerDisplay();
                
                if (timer <= 10) {
                    document.getElementById('timer').classList.add('warning');
                }
                
                if (timer <= 0) {
                    clearInterval(timerInterval);
                    // Auto-select a random wrong answer or skip
                    if (selectedOption === null) {
                        const correctAnswer = quizData[currentQuestion].correct;
                        let randomWrong;
                        do {
                            randomWrong = Math.floor(Math.random() * quizData[currentQuestion].options.length);
                        } while (randomWrong === correctAnswer);
                        selectOption(randomWrong);
                    }
                }
            }, 1000);
        }

        function updateTimerDisplay() {
            document.getElementById('timer').textContent = `Time: ${timer}s`;
            if (timer > 10) {
                document.getElementById('timer').classList.remove('warning');
            }
        }

        function resetTimer() {
            clearInterval(timerInterval);
            timer = 30;
            updateTimerDisplay();
            document.getElementById('timer').classList.remove('warning');
        }