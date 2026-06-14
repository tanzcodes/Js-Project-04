// Computer ek random number chunta hai 1 se 10 ke darmiyan
        let randomNumber = Math.floor(Math.random() * 10) + 1;

        function checkGuess() {
            let guess = document.getElementById("userGuess").value;
            let msg = document.getElementById("message");

            if (guess == randomNumber) {
                msg.innerHTML = "🎉 Bingo! Correct Answer!";
                msg.style.color = "#00ffcc";
            } else if (guess > randomNumber) {
                msg.innerHTML = "Too high! Try again.";
                msg.style.color = "#ff4d4d";
            } else if (guess < randomNumber) {
                msg.innerHTML = "Too low! Try again.";
                msg.style.color = "#ff4d4d";
            }
        }
   