// percentage.js

// =====================
// LOAD PERCENTAGE TOOL UI
// =====================
function loadPercentageTool() {
  const area = document.getElementById("tool-area");
  area.innerHTML = `
    <h3>Percentage Calculator</h3>
    <p>Calculate your percentage easily:</p>

    <label>Total Marks:</label>
    <input type="number" id="totalMarks" placeholder="Enter total marks"><br><br>

    <label>Obtained Marks:</label>
    <input type="number" id="obtainedMarks" placeholder="Enter obtained marks"><br><br>

    <button onclick="calculatePercentage()">Solve</button>

    <div id="percentageResult" style="margin-top:15px; font-weight:bold;"></div>
  `;
}

// =====================
// CALCULATE PERCENTAGE
// =====================
function calculatePercentage() {
  const total = parseFloat(document.getElementById("totalMarks").value);
  const obtained = parseFloat(document.getElementById("obtainedMarks").value);

  if (isNaN(total) || isNaN(obtained)) {
    alert("Please enter valid numbers!");
    return;
  }
  if (total <= 0) {
    alert("Total marks must be greater than 0!");
    return;
  }

  const percent = (obtained / total) * 100;
  document.getElementById("percentageResult").innerText = 
    `Your Percentage is: ${percent.toFixed(2)}%`;
}