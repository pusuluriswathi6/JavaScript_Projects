const buttonValues = [
    "AC",
    "+/-",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "="
];
const rightSymbols = ["+", "-", "/", "*", "="];
const topSymbols = ["AC", "+/-", "%"];

const display = document.getElementById("display");
let A = null;
let operator = null;
let B = null;

function clearAll() {
    A = null;
    operator = null;
    B = null;
    display.value = "";
}

for (let i = 0; i < buttonValues.length; i++) {
    let value = buttonValues[i];
    let button = document.createElement("button");
    button.innerText = value;

    if (value === "0") {
        button.style.width = "200px";
        button.style.gridColumn = "span 2";
    }

    if (rightSymbols.includes(value)) {
        button.style.backgroundColor = "#ff4da6";
        button.style.color = "white";
    } else if (topSymbols.includes(value)) {
        button.style.backgroundColor = "#ff9ec7";
    }

    button.addEventListener("click", function () {
        if (rightSymbols.includes(value)) {
            if (value === "=") {
                if (A !== null && operator !== null) {
                    B = display.value;
                    const numA = Number(A);
                    const numB = Number(B);

                    if (operator === "/") {
                        display.value = numA / numB;
                    } else if (operator === "*") {
                        display.value = numA * numB;
                    } else if (operator === "+") {
                        display.value = numA + numB;
                    } else if (operator === "-") {
                        display.value = numA - numB;
                    }

                    A = display.value;
                    operator = null;
                    B = null;
                }
            } else {
                operator = value;
                A = display.value;
                display.value = "";
            }
        } else if (topSymbols.includes(value)) {
            if (value === "AC") {
                clearAll();
            } else if (value === "+/-") {
                if (display.value !== "" && display.value !== "0") {
                    if (display.value[0] === "-") {
                        display.value = display.value.slice(1);
                    } else {
                        display.value = "-" + display.value;
                    }
                }
            } else if (value === "%") {
                display.value = Number(display.value) / 100;
            }
        } else {
            if (value === ".") {
                if (display.value === "" || display.value === "0") {
                    display.value = "0.";
                } else if (!display.value.includes(".")) {
                    display.value += value;
                }
            } else if (display.value === "0" || display.value === "") {
                display.value = value;
            } else {
                display.value += value;
            }
        }
    });

    document.getElementById("buttons").appendChild(button);
}