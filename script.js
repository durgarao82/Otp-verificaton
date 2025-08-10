let inputs = [...document.querySelectorAll('input')];

        inputs.forEach((element, index) => {
            element.addEventListener('keyup', (e) => {
                if (e.key >= 0 && e.key <= 9) { 
                    if (index + 1 < inputs.length) {
                        inputs[index + 1].focus();
                    }
                } else if (e.key === "Backspace" && index > 0) {
                    inputs[index - 1].focus();
                }
            });
        });