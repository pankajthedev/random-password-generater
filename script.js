const passwordField = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const feedback = document.getElementById("feedback");

const upper = document.getElementById("uppercase");
const lower = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

lengthRange.addEventListener("input", () => {
  lengthValue.textContent = lengthRange.value;
});

generateBtn.addEventListener("click", () => {
  const length = parseInt(lengthRange.value);
  const hasUpper = upper.checked;
  const hasLower = lower.checked;
  const hasNumber = numbers.checked;
  const hasSymbol = symbols.checked;

  if (!hasUpper && !hasLower && !hasNumber && !hasSymbol) {
    showFeedback("Please select at least one character type.");
    return;
  }

  const password = generatePassword(
    length,
    hasUpper,
    hasLower,
    hasNumber,
    hasSymbol,
  );
  passwordField.value = password;
  showFeedback("Password generated successfully! ✅");
});

copyBtn.addEventListener("click", () => {
  if (!passwordField.value) {
    showFeedback("No password to copy!");
    return;
  }
  navigator.clipboard.writeText(passwordField.value);
  showFeedback("Copied to clipboard! 📋");
});

function generatePassword(length, upper, lower, number, symbol) {
  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()-_=+[]{};:,.<>?";

  let pool = "";
  if (upper) pool += upperChars;
  if (lower) pool += lowerChars;
  if (number) pool += numberChars;
  if (symbol) pool += symbolChars;

  let password = "";
  for (let i = 0; i < length; i++) {
    password += pool.charAt(Math.floor(Math.random() * pool.length));
  }

  return password;
}

function showFeedback(message) {
  feedback.textContent = message;
  feedback.style.opacity = 1;
  setTimeout(() => {
    feedback.style.opacity = 0;
  }, 2000);
}
