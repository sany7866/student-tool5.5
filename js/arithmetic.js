// =====================
// LOAD ARITHMETIC TOOL (LEVEL 3 ENHANCED)
// =====================
function loadArithmeticTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Arithmetic Calculator (Level 3 Enhanced)</h3>

    <p class="info-text">
      Examples of questions that can be solved:<br>
      5 + 3 × 2<br>
      (10 + 5) × 2<br>
      2^3 + 4<br>
      1/2 + 3/4<br>
      20 ÷ (5 + 5)<br>
      (2 + 3) × (4 - 1) / 2<br>
    </p>

    <input type="text" id="arithInput" placeholder="Write question here">

    <input type="file" id="imageInput" accept="image/*">
    <button onclick="readArithmeticImage()">Upload Image 📷</button>

    <button onclick="solveArithmetic()">Calculate</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (BASIC)
// =====================
function readArithmeticImage() {
  const file = document.getElementById("imageInput").files[0];
  if (!file) return alert("Select image first!");
  alert("OCR basic mode: Please type manually for now.");
}

// =====================
// MAIN SOLVE FUNCTION
// =====================
function solveArithmetic() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  const input = document.getElementById("arithInput").value;

  if (!input) {
    alert("Enter a calculation!");
    return;
  }

  const steps = [];

  try {
    let expr = input.replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");

    steps.push(`Given Expression: ${input}`);
    steps.push(`Step 1: Solve brackets`);

    // =====================
    // BRACKETS
    // =====================
    while (expr.includes("(")) {
      const innerMatch = expr.match(/\(([^()]+)\)/);
      if (!innerMatch) break;

      const inner = innerMatch[1];
      const innerResult = calculateSimple(inner, steps);

      steps.push(`Solve bracket: (${inner}) = ${innerResult}`);

      expr = expr.replace(innerMatch[0], innerResult);
    }

    steps.push(`After brackets: ${expr}`);
    steps.push(`Step 2: Solve powers`);
    steps.push(`Step 3: Multiply & Divide (left to right)`);
    steps.push(`Step 4: Add & Subtract`);

    // =====================
    // FINAL CALCULATION
    // =====================
    const result = calculateSimple(expr, steps);

    steps.push(`Final Answer: ${result}`);

    document.getElementById("result").innerText = "Answer: " + result;
    document.getElementById("steps").innerHTML =
      "<h4>Step-by-step solution:</h4>" +
      steps.map(s => `<p>${s}</p>`).join("");

    recordUsage("arithmetic");

  } catch (e) {
    document.getElementById("result").innerText = "❌ Invalid expression!";
    document.getElementById("steps").innerHTML = "";
  }
}

// =====================
// CALCULATION ENGINE
// =====================
function calculateSimple(expr, steps) {

  // =====================
  // POWERS (^)
  // =====================
  expr = expr.replace(/(-?\d+(\.\d+)?)\^(-?\d+(\.\d+)?)/g, (m, a, _, b) => {
    const val = parseFloat(Math.pow(parseFloat(a), parseFloat(b)).toFixed(4));
    steps.push(`Power: ${a}^${b} = ${val}`);
    return val;
  });

  // =====================
  // MULTIPLY & DIVIDE
  // =====================
  expr = solveMD(expr, steps);

  // =====================
  // ADD & SUBTRACT
  // =====================
  const result = solveAS(expr, steps);

  return result;
}

// =====================
// MULTIPLY & DIVIDE
// =====================
function solveMD(expr, steps) {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  const regex = /(-?\d+(\.\d+)?)([*/])(-?\d+(\.\d+)?)/;

  while (regex.test(expr)) {
    expr = expr.replace(regex, (match, a, _, op, b) => {
      a = parseFloat(a);
      b = parseFloat(b);

      if (op === "/" && b === 0) throw "Division by zero!";

      const val = op === "*" ? a * b : a / b;

      steps.push(`${a} ${op === "*" ? "×" : "÷"} ${b} = ${parseFloat(val.toFixed(4))}`);

      return parseFloat(val.toFixed(4));
    });
  }

  return expr;
}

// =====================
// ADDITION & SUBTRACTION
// =====================
function solveAS(expr, steps) {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  const tokens = expr.match(/[+-]?\d+(\.\d+)?/g);
  if (!tokens) throw "Invalid expression";

  const result = parseFloat(
    tokens.reduce((sum, val) => sum + parseFloat(val), 0).toFixed(4)
  );

  steps.push(`Addition/Subtraction result = ${result}`);
  return result;
}