// --- Crop Database with Ideal Ranges ---
const crops = [
  { name: "Mango 🥭", n: [50, 80], p: [40, 70], k: [40, 70], ph: [5.5, 7.5], moisture: [30, 60], temp: [20, 35], advice: "Apply FYM, Urea & Potash." },
  { name: "Coconut 🥥", n: [40, 70], p: [30, 60], k: [50, 80], ph: [5.5, 7], moisture: [50, 80], temp: [25, 35], advice: "Use NPK (20:10:30) mix fertilizer." },
  { name: "Cashew 🌰", n: [20, 40], p: [30, 60], k: [20, 40], ph: [5, 6], moisture: [30, 60], temp: [20, 32], advice: "Apply organic manure + potash." },
  { name: "Banana 🍌", n: [60, 90], p: [30, 60], k: [40, 70], ph: [5.5, 7], moisture: [60, 90], temp: [22, 35], advice: "Apply nitrogen-rich fertilizers." },
  { name: "Rice 🌾", n: [40, 70], p: [30, 60], k: [30, 60], ph: [5.5, 6.5], moisture: [70, 100], temp: [20, 32], advice: "Use Urea + DAP." },
  { name: "Pineapple 🍍", n: [30, 50], p: [20, 50], k: [30, 50], ph: [4.5, 6], moisture: [40, 60], temp: [20, 30], advice: "Use compost + NPK." },
  { name: "Sapota (Chikoo) 🍒", n: [30, 60], p: [30, 60], k: [30, 60], ph: [6, 8], moisture: [40, 70], temp: [22, 35], advice: "Apply FYM + NPK." }
];

// Load crop cards into grid
const cropGrid = document.getElementById("cropGrid");
crops.forEach(crop => {
  const card = document.createElement("div");
  card.className = "crop-card";
  card.innerHTML = `
    <h3>${crop.name}</h3>
    <p><strong>Ideal Conditions:</strong> N=${crop.n[0]}–${crop.n[1]}, P=${crop.p[0]}–${crop.p[1]}, K=${crop.k[0]}–${crop.k[1]}, pH=${crop.ph[0]}–${crop.ph[1]}, Moisture=${crop.moisture[0]}–${crop.moisture[1]}%, Temp=${crop.temp[0]}–${crop.temp[1]}°C</p>
    <p><strong>Fertilizer:</strong> ${crop.advice}</p>
  `;
  cropGrid.appendChild(card);
});

// Chart instance
let soilChart;

// --- Form Handler ---
document.getElementById("soilForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Input values
  let n = parseFloat(document.getElementById("nitrogen").value);
  let p = parseFloat(document.getElementById("phosphorus").value);
  let k = parseFloat(document.getElementById("potassium").value);
  let ph = parseFloat(document.getElementById("ph").value);
  let moisture = parseFloat(document.getElementById("moisture").value);
  let temp = parseFloat(document.getElementById("temperature").value);

  // --- Scoring Logic ---
  let bestCrop = null;
  let bestScore = -1;

  crops.forEach(crop => {
    let score = 0;
    if (n >= crop.n[0] && n <= crop.n[1]) score++;
    if (p >= crop.p[0] && p <= crop.p[1]) score++;
    if (k >= crop.k[0] && k <= crop.k[1]) score++;
    if (ph >= crop.ph[0] && ph <= crop.ph[1]) score++;
    if (moisture >= crop.moisture[0] && moisture <= crop.moisture[1]) score++;
    if (temp >= crop.temp[0] && temp <= crop.temp[1]) score++;

    if (score > bestScore) {
      bestScore = score;
      bestCrop = crop;
    }
  });

  // Always recommend something
  let recommendation = bestCrop ? bestCrop.name : "Rice 🌾";
  let advice = bestCrop ? bestCrop.advice : "Balanced fertilizers recommended.";

  // Show result
  document.getElementById("result").innerHTML = `
    <h3>Recommended Crop: ${recommendation}</h3>
    <p><strong>Fertilizer Advice:</strong> ${advice}</p>
    <p><em>Input → N=${n}, P=${p}, K=${k}, pH=${ph}, Moisture=${moisture}%, Temp=${temp}°C</em></p>
  `;

  // --- Chart ---
  const ctx = document.getElementById("soilChart").getContext("2d");
  if (soilChart) soilChart.destroy();

  soilChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Nitrogen (N)", "Phosphorus (P)", "Potassium (K)", "pH"],
      datasets: [{
        label: "Soil Values",
        data: [n, p, k, ph],
        backgroundColor: ["#2c6e49", "#6da34d", "#a1c349", "#f0a202"]
      }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
});
