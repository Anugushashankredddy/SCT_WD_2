const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const historyList = document.getElementById("history");
const clearHistoryBtn = document.getElementById("clearHistory");

let expression = "";

// Load history from local storage
let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

// Display history on page load
renderHistory();

// Button Click Events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        handleInput(value);

    });

});

// Handle Inputs
function handleInput(value) {

    if (value === "C") {

        expression = "";
        display.value = "";

    }

    else if (value === "⌫") {

        expression = expression.slice(0, -1);
        display.value = expression;

    }

    else if (value === "=") {

        calculateResult();

    }

    else {

        expression += value;
        display.value = expression;

    }
}

// Calculate Result
function calculateResult() {

    try {

        if (expression.trim() === "") {
            return;
        }

        const originalExpression = expression;
        const result = eval(expression);

        if (result === Infinity || isNaN(result)) {
            throw new Error();
        }

        display.value = result;
        expression = result.toString();

        // Save calculation to history
        history.unshift(`${originalExpression} = ${result}`);

        localStorage.setItem(
            "calcHistory",
            JSON.stringify(history)
        );

        renderHistory();

    }

    catch {

        display.value = "Error";
        expression = "";

    }
}

// Show History
function renderHistory() {

    historyList.innerHTML = "";

    history.forEach(item => {

        const li = document.createElement("li");
        li.textContent = item;

        historyList.appendChild(li);

    });

}

// Clear History Button
clearHistoryBtn.addEventListener("click", () => {

    history = [];

    localStorage.removeItem("calcHistory");

    renderHistory();

});

// Keyboard Support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        ["+", "-", "*", "/", ".", "%"].includes(key)
    ) {

        expression += key;
        display.value = expression;

    }

    else if (key === "Enter") {

        calculateResult();

    }

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression;

    }

    else if (key === "Escape") {

        expression = "";
        display.value = "";

    }

});