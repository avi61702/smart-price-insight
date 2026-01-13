import { calculateFairRent, getVerdict } from "./logic/priceCalculator.js";

document.getElementById("analyzeBtn").addEventListener("click", () => {
  const city = document.getElementById("city").value.trim();
  const area = parseInt(document.getElementById("area").value);
  const rent = parseInt(document.getElementById("rent").value);

  // Basic validation
  if (!city || isNaN(area) || isNaN(rent)) {
    alert("Please fill in all fields correctly.");
    return;
  }

  // Calculate fair rent and verdict
  const fair = calculateFairRent(city, area);
  const verdict = getVerdict(rent, fair);

  // Update UI
  document.getElementById("fairRent").innerText = fair;
  document.getElementById("verdict").innerText = verdict;

  // Show result card
  document.getElementById("result").classList.remove("hidden");
});
