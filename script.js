        const spellArea = document.getElementById("spellArea");
        const generateButton = document.getElementById("generateButton");
        const resetButton = document.getElementById("resetButton");
        const ingredientsList = document.getElementById("ingredientsList").getElementsByTagName("li");

        function randomColor() {
            return "#" + Math.floor(Math.random()*16777215).toString(16);
        }

        generateButton.addEventListener("click", function () {
            let countdown = 3;
            spellArea.textContent = countdown;

            let timer = setInterval(() => {
                countdown--;
                if (countdown > 0) {
                    spellArea.textContent = countdown;
                } else {
                    clearInterval(timer);
                    const randomIndex = Math.floor(Math.random() * ingredientsList.length);
                    const randomIngredient = ingredientsList[randomIndex].textContent;

                    spellArea.textContent = randomIngredient;
                    spellArea.style.backgroundColor = randomColor();
                }
            }, 3000);
        });
        resetButton.addEventListener("click", function () {
            spellArea.textContent = "";
            spellArea.style.backgroundColor = "white";
        });