let display = document.getElementById("display");

function appendValue(value) {
  if (display.textContent === "0" || display.textContent === "ERROR") {
    display.textContent = value;
  } else {
    display.textContent += value;
  }
}

function clearDisplay() {
  display.textContent = "0";
}

function deleteLast() {
  if (display.textContent.length === 1 || display.textContent === "ERROR") {
    display.textContent = "0";
  } else {
    display.textContent = display.textContent.slice(0, -1);
  }
}

function calculateResult() {
  try {
    const result = eval(display.textContent);
    display.textContent = result;
  } catch {
    display.textContent = "ERROR";
  }
}