// =====================
// LOAD STATISTICS TOOL UI
// =====================
function loadStatisticsTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Statistics Solver (Pro Teacher Style 📊)</h3>

    <p class="info-text">
      Examples:<br>
      2,5,7,3,5<br>
      10, 15, 20, 25
    </p>

    <input type="text" id="statInput" placeholder="Enter numbers (e.g., 2,5,7,3,5)">

    <input type="file" id="statImageInput" accept="image/*">
    <button onclick="readStatisticsImage()">Upload Image 📷</button>

    <button onclick="solveStatistics()">Solve</button>

    <div id="result" style="margin-top:10px; font-weight:bold;"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (NO ALERT)
// =====================
async function readStatisticsImage() {
  const file = document.getElementById("statImageInput").files[0];
  const resultBox = document.getElementById("result");

  if (!file) {
    resultBox.innerText = "⚠ Please select an image first!";
    return;
  }

  resultBox.innerText = "Reading image... ⏳";

  try {
    const { data: { text } } = await Tesseract.recognize(file, "eng");
    const cleaned = text.replace(/\n/g, " ").replace(/[^0-9,.-]/g, "").trim();

    document.getElementById("statInput").value = cleaned;
    resultBox.innerText = "OCR Completed ✅ (Edit if needed)";
  } catch {
    resultBox.innerText = "❌ OCR failed. Type manually.";
  }
}

// =====================
// SOLVE STATISTICS (NO ALERT)
// =====================
function solveStatistics() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let input = document.getElementById("statInput").value.trim();
  let resultBox = document.getElementById("result");

  if (!input) {
    resultBox.innerText = "⚠ Please enter numbers!";
    return;
  }

  let numbers = input.split(",")
    .map(n => parseFloat(n.trim()))
    .filter(n => !isNaN(n));

  if (numbers.length === 0) {
    resultBox.innerText = "⚠ Invalid input! Enter numbers like 2,5,7";
    return;
  }

  let steps = [];

  steps.push(`Given numbers: ${numbers.join(", ")}`);

  // Mean
  let sum = numbers.reduce((a, b) => a + b, 0);
  let mean = sum / numbers.length;
  steps.push(`Mean = ${sum} / ${numbers.length} = ${mean.toFixed(2)}`);

  // Median
  let sorted = [...numbers].sort((a, b) => a - b);
  let mid = Math.floor(sorted.length / 2);
  let median = sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];

  steps.push(`Median = ${median}`);

  // Mode
  let freq = {};
  numbers.forEach(n => freq[n] = (freq[n] || 0) + 1);
  let maxFreq = Math.max(...Object.values(freq));
  let mode = Object.keys(freq).filter(n => freq[n] === maxFreq);

  steps.push(`Mode = ${mode.join(", ")}`);

  // Range
  let range = Math.max(...numbers) - Math.min(...numbers);
  steps.push(`Range = ${range}`);

  // Variance & Std Dev
  let variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numbers.length;
  let stdDev = Math.sqrt(variance);

  steps.push(`Variance = ${variance.toFixed(2)}`);
  steps.push(`Std Dev = ${stdDev.toFixed(2)}`);

  // Quartiles
  function quartile(arr, q) {
    let pos = (arr.length - 1) * q;
    let base = Math.floor(pos);
    let rest = pos - base;
    return arr[base] + (arr[base + 1] - arr[base]) * rest || arr[base];
  }

  let Q1 = quartile(sorted, 0.25);
  let Q3 = quartile(sorted, 0.75);
  let IQR = Q3 - Q1;

  steps.push(`Q1 = ${Q1}`);
  steps.push(`Q3 = ${Q3}`);
  steps.push(`IQR = ${IQR}`);

  // OUTPUT
  resultBox.innerText = "✅ Calculation Completed";

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("statistics");
}