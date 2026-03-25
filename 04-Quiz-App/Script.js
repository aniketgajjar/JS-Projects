
        const answers = {
            q1: 'b',
            q2: 'a',
            q3: 'b',
            q4: 'd',
            q5: 'a',
            q6: 'b',
            q7: 'a',
            q8: 'a',
            q9: 'c',
            q10: 'a'
        };

        function submitQuiz() {
            let score = 0;
            let total = 10;

            for (let q in answers) {
                const selected = document.querySelector(`input[name="${q}"]:checked`);
                if (selected && selected.value === answers[q]) {
                    score++;
                }
            }

            let percentage = (score / total) * 100;
            let grade = '';

            if (percentage >= 90) {
                grade = 'A+';
            } else if (percentage >= 80) {
                grade = 'A';
            } else if (percentage >= 70) {
                grade = 'B';
            } else if (percentage >= 60) {
                grade = 'C';
            } else if (percentage >= 50) {
                grade = 'D';
            } else {
                grade = 'F';
            }

            document.getElementById('quiz').classList.add('hidden');
            document.getElementById('result').classList.remove('hidden');
            document.getElementById('result').innerHTML = `
                <h2>Quiz Complete! 🎉</h2>
                <p><strong>Aapke Marks:</strong> ${score} / ${total}</p>
                <p><strong>Percentage:</strong> ${percentage}%</p>
                <p><strong>Grade:</strong> ${grade}</p>
                <button onclick="location.reload()">Dobara Try Karo</button>
            `;
        }