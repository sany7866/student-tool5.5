// =====================
// LOAD MATH TOOL UI (ULTRA PRO)
// =====================
function loadMathTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Advanced Math Solver 🚀</h3>

    <p class="info-text">
      Examples:<br>
      (2 + 3) * 4<br>
      2^3 + 5<br>
      sqrt(36) + 4<br>
      50% of 200<br>
      (10 + 5%) * 100
    </p>

    <input type="text" id="mathInput" placeholder="Enter any math problem...">

    <button onclick="solveMath()">Solve</button>
    <button onclick="clearMath()">Clear</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>

    <h4>History 📜</h4>
    <div id="history"></div>
  `;

  // ENTER KEY SUPPORT
  document.getElementById("mathInput").addEventListener("keypress", function(e){
    if(e.key === "Enter") solveMath();
  });

  loadHistory();
}

// =====================
// MAIN SOLVER
// =====================
function solveMath() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let input = document.getElementById("mathInput").value.trim();

  if (!input) {
    alert("Enter a math problem!");
    return;
  }

  let steps = [];
  let result;

  try {
    steps.push(`🧠 Given: ${input}`);

    // =====================
    // SMART PARSER
    // =====================
    let exp = input.toLowerCase();

    // % of
    exp = exp.replace(/(\d+)%\s*of\s*(\d+)/g, "($1/100)*$2");

    // number%
    exp = exp.replace(/(\d+)%/g, "($1/100)");

    // power ^
    exp = exp.replace(/\^/g, "**");

    // sqrt
    exp = exp.replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)");

    // remove invalid chars (security)
    exp = exp.replace(/[^0-9+\-*/().%*\s]/g, "");

    steps.push(`Step 1: Clean & convert expression`);
    steps.push(exp);

    // =====================
    // CALCULATE
    // =====================
    result = Function('"use strict"; return (' + exp + ')')();

    steps.push(`Step 2: Apply order of operations (BODMAS)`);
    steps.push(`Step 3: Final Answer = ${result}`);

    // =====================
    // SAVE HISTORY
    // =====================
    saveHistory(input, result);

  } catch (err) {
    result = "❌ Invalid expression";
    steps.push("Error: Invalid input or format");
  }

  // =====================
  // OUTPUT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  loadHistory();
  recordUsage("math");
}

// =====================
// CLEAR
// =====================
function clearMath() {
  document.getElementById("mathInput").value = "";
  document.getElementById("result").innerText = "";
  document.getElementById("steps").innerHTML = "";
}

// =====================
// HISTORY SYSTEM
// =====================
function saveHistory(q, a) {
  let history = JSON.parse(localStorage.getItem("mathHistory")) || [];

  history.unshift({ q, a });

  if (history.length > 10) history.pop();

  localStorage.setItem("mathHistory", JSON.stringify(history));
}

function loadHistory() {
  const box = document.getElementById("history");
  if (!box) return;

  let history = JSON.parse(localStorage.getItem("mathHistory")) || [];

  if (history.length === 0) {
    box.innerHTML = "<p>No history yet</p>";
    return;
  }

  box.innerHTML = history.map(item =>
    `<p onclick="reuseHistory('${item.q}')"
        style="cursor:pointer;">
        🧮 ${item.q} = <b>${item.a}</b>
     </p>`
  ).join("");
}

// =====================
// REUSE HISTORY
// =====================
function reuseHistory(value) {
  document.getElementById("mathInput").value = value;
  solveMath();
}