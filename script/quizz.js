        const questions = document.querySelectorAll('.question-block');
        let current = 0;
        let score = 0;

        // Affiche la question suivante ou le résultat final
        function showNextQuestion() {
          questions[current].classList.remove('active');
          current++;
          if (current < questions.length) {
            questions[current].classList.add('active');
          } else {
            showResult();
          }
        }

        // Affiche le score final avec certificat si tout est correct
        function showResult() {
          const result = document.getElementById('result');
          result.style.display = 'block';
          if (score === questions.length) {
            result.innerHTML = `Bravo ! Tu as obtenu ${score}/${questions.length} !<br><img src="../img/quizz/CERTIF.png" alt="Certificat">`;
          } else {
            result.innerHTML = `Tu as eu ${score}/${questions.length}. <br><button class="restart-btn" onclick="location.reload()">Recommencer</button>`;
          }
        }

        // Gestion des clics sur les boutons de réponse
        document.querySelectorAll('.answer-btn').forEach(button => {
          button.addEventListener('click', () => {
            const parent = button.closest('.question-block');
            const correctAnswer = parent.getAttribute('data-correct');
            const isCorrect = button.textContent.trim() === correctAnswer.trim();

            if (isCorrect) {
              button.classList.add('correct');
              score++;
            } else {
              button.classList.add('wrong');
            }

            // Empêche de cliquer à nouveau sur la même question
            parent.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);

            // Passe automatiquement à la question suivante
            setTimeout(showNextQuestion, 1000);
          });
        });
