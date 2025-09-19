const form = document.querySelector("form");
const suggestion = document.querySelector("#suggestion");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const results = document.querySelector("#results");

  if (height === " " || height === 0 || isNaN(height)) {
    results.innerHTML = `Enter A valid Height`;
  } else if (weight === " " || weight === 0 || isNaN(weight)) {
    results.innerHTML = `Enter A valid weight`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    results.innerHTML = `<span>${bmi}</span>`;
    if (bmi < 18.6) {
      suggestion.innerHTML = `Your Under Weight`;
      suggestion.style.color = "red";
    }
    if (bmi > 18.6 && bmi < 24.9) {
      suggestion.innerHTML = `Your In Normal Range`;
      suggestion.style.color = "green";
    }
    if (bmi > 24.9) {
      suggestion.innerHTML = `Your Over Weight`;
      suggestion.style.color = "red";
    }
  }
});
