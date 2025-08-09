const keys = [
  "%",
  "^",
  "C",
  "AC",
  "7",
  "8",
  "9",
  "/",
  "4",
  "5",
  "6",
  "*",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "-",
  "=",
];
let sum = [];

const calcScreen = document.getElementById("calc-screen");
const calcKeys = document.getElementById("calc-keys");

// Create buttons dynamically
keys.forEach((k) => {
  const btn = document.createElement("button");
  btn.textContent = k;
  btn.addEventListener("click", () => handleButtonClick(k));
  calcKeys.appendChild(btn);
});

function updateScreen() {
  calcScreen.textContent = sum.length ? sum.join("") : "0";

  // Adjust text size like original
  calcScreen.classList.toggle("text-sm", sum.length > 7);
  calcScreen.classList.toggle("text-xs", sum.length > 8);
  calcScreen.classList.toggle("text-xxs", sum.length > 9);
}

function handleButtonClick(value) {
  if (value === "=" && !sum.includes("Error")) {
    try {
      const calcString = sum.join("");
      const calcSum = eval(calcString);
      sum = [calcSum];
    } catch {
      sum = ["Error"];
    }
    updateScreen();
    return;
  }

  if (value === "C") {
    sum.pop();
    updateScreen();
    return;
  }

  if (value === "AC") {
    sum = [];
    updateScreen();
    return;
  }

  if (value === "^") {
    sum.push("**");
    updateScreen();
    return;
  }

  if (value === "%") {
    sum.push("/100");
    updateScreen();
    return;
  }

  sum.push(value);
  updateScreen();
}

// Keyboard support
window.addEventListener("keydown", (event) => {
  const { key } = event;
  const operatorKeys = ["Enter", "=", "%", ".", "/", "*", "-", "+"];

  if (key === "Escape") {
    handleButtonClick("AC");
  } else if (key === "Backspace") {
    handleButtonClick("C");
  } else if (operatorKeys.includes(key)) {
    handleButtonClick(key === "Enter" ? "=" : key);
  } else if (/\d/.test(key)) {
    handleButtonClick(key);
  }
});
