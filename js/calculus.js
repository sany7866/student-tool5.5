// =====================
// LOAD CALCULUS TOOL UI
// =====================
function loadCalculusTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>AI Calculus Solver (Pro Teacher Style 🤖)</h3>

    <p class="info-text">
      Examples:<br>
      Derivative: 3x^2 + 2x, sin(x), x*sin(x)<br>
      Definite Integral: x^2 from 0 to 2<br>
      Indefinite Integral: ∫x^2 dx<br>
      Limit: limit sin(x)/x<br>
      Second Derivative: second derivative of x^3 + 2x
    </p>

    <input type="text" id="calcInput" placeholder="Type any math problem">
    <input type="file" id="calcImageInput" accept="image/*">
    <button onclick="readCalculusImage()">Upload Image 📷</button>
    <button onclick="solveCalculus()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR PLACEHOLDER
// =====================
async function readCalculusImage() {
  const file = document.getElementById("calcImageInput").files[0];
  if (!file) return alert("Select image first!");

  const resultBox = document.getElementById("result");
  resultBox.innerText = "Reading image... ⏳";

  try {
    const { data: { text } } = await Tesseract.recognize(file, "eng");
    const cleaned = text.replace(/\n/g, " ").replace(/[^a-zA-Z0-9+\-*/^(). ]/g, "").trim();
    document.getElementById("calcInput").value = cleaned;
    resultBox.innerText = "OCR Completed ✅";
  } catch {
    resultBox.innerText = "OCR failed ❌";
  }
}

// =====================
// TYPE DETECTOR
// =====================
function detectType(input) {
  input = input.toLowerCase();

  if (input.includes("limit") || input.includes("lim")) return "limit";
  if (input.includes("second derivative")) return "second-derivative";
  if (input.includes("from") && input.includes("to")) return "definite-integral";
  if (input.includes("∫") || input.includes("integral")) return "integral";
  if (input.includes("d/dx") || input.includes("derivative") || input.includes("x")) return "derivative";

  return "unknown";
}

// =====================
// MAIN SOLVER
// =====================
function solveCalculus(){
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  const raw = document.getElementById("calcInput").value.trim();
  if (!raw) { alert("Enter a question!"); return; }

  const input = raw.toLowerCase();
  const steps = [];
  let result = "";

  const type = detectType(input);
  steps.push(`🧠 Detected Problem Type: ${type.toUpperCase()}`);
  steps.push(`Given: ${raw}`);

  // =====================
  // LIMIT
  // =====================
  if (type === "limit") {
    if (input.includes("sin(x)/x")) {
      steps.push("Step 1: Apply standard limit formula");
      steps.push("lim(x→0) sin(x)/x = 1");
      result = "1";
    } else if (input.includes("1/x")) {
      steps.push("Step 1: As x → ∞, denominator increases");
      steps.push("Step 2: Value approaches 0");
      result = "0";
    } else result = "Limit not supported yet";
  }

  // =====================
  // SECOND DERIVATIVE
  // =====================
  else if (type === "second-derivative") {
    let expr = input.replace("second derivative of", "").trim();
    steps.push("Step 1: Compute first derivative");
    let first = derivativeSimple(expr);
    steps.push(`f'(x) = ${first}`);
    steps.push("Step 2: Compute second derivative");
    let second = derivativeSimple(first);
    steps.push(`f''(x) = ${second}`);
    result = second;
  }

  // =====================
  // DEFINITE INTEGRAL
  // =====================
  else if (type === "definite-integral") {
    let match = input.match(/(.+) from (.+) to (.+)/);
    if (match) {
      let expr = match[1].trim(), a = parseFloat(match[2]), b = parseFloat(match[3]);
      let intExpr = integralSimple(expr).replace(" + C", "");
      steps.push(`Step 1: Integrate the expression → ∫${expr} dx = ${intExpr} + C`);
      steps.push(`Step 2: Apply limits from ${a} to ${b}`);
      let upper = eval(intExpr.replace(/x/g, `(${b})`));
      let lower = eval(intExpr.replace(/x/g, `(${a})`));
      steps.push(`Upper = ${upper.toFixed(4)}, Lower = ${lower.toFixed(4)}`);
      result = (upper - lower).toFixed(4);
      steps.push(`Final Answer = ${result}`);
    }
  }

  // =====================
  // DERIVATIVE
  // =====================
  else if (type === "derivative") {
    let expr = input.replace("derivative of", "").replace("d/dx", "").trim();
    steps.push("Step 1: Apply derivative rules");
    result = smartDerivative(expr, steps);
    steps.push(`Final Answer = ${result}`);
  }

  // =====================
  // INTEGRAL
  // =====================
  else if (type === "integral") {
    let expr = input.replace("integral of", "").replace("∫", "").trim();
    steps.push("Step 1: Apply integration rules");
    result = integralSimple(expr, steps);
    steps.push(`Final Answer = ${result}`);
  }

  else result = "❌ Could not detect problem type";

  // =====================
  // OUTPUT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;
  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" + steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("calculus");
}

// =====================
// SMART DERIVATIVE
// =====================
function smartDerivative(expr, steps) {
  if (expr === "sin(x)") { steps.push("d/dx sin(x) = cos(x)"); return "cos(x)"; }
  if (expr === "cos(x)") { steps.push("d/dx cos(x) = -sin(x)"); return "-sin(x)"; }
  if (expr === "tan(x)") { steps.push("d/dx tan(x) = sec^2(x)"); return "sec^2(x)"; }
  if (expr.includes("*")) {
    let [f, g] = expr.split("*");
    steps.push("Using Product Rule");
    return `(${derivativeSimple(f)})*${g} + ${f}*(${derivativeSimple(g)})`;
  }
  if (expr.includes("/")) {
    let [f, g] = expr.split("/");
    steps.push("Using Quotient Rule");
    return `((${derivativeSimple(f)})*${g} - ${f}*(${derivativeSimple(g)})) / (${g}^2)`;
  }
  return derivativeSimple(expr);
}

// =====================
// SIMPLE DERIVATIVE
// =====================
function derivativeSimple(expr) {
  let match = expr.match(/([+-]?\d*)x\^(\d+)/);
  if (match) { let a = parseFloat(match[1]) || 1, n = parseFloat(match[2]); return `${a*n}x^${n-1}`; }
  if (expr.includes("x")) return "1";
  return "0";
}

// =====================
// SIMPLE INTEGRAL
// =====================
function integralSimple(expr) {
  let match = expr.match(/([+-]?\d*)x\^(\d+)/);
  if (match) { let a = parseFloat(match[1]) || 1, n = parseFloat(match[2]); return `${a/(n+1)}x^${n+1} + C`; }
  if (expr.includes("x")) return "0.5x^2 + C";
  return expr + "x + C";
}