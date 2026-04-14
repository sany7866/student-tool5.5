// =====================
// LOAD TRIGONOMETRY TOOL UI
// =====================
function loadTrigonometryTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Trigonometry Solver (Advanced)</h3>

    <p class="info-text">
      Examples:<br>
      sin(30°)<br>
      cos(π/4)<br>
      tan(45°)<br>
      arcsin(0.5)<br>
      Law of Sines: a=5, A=30°, B=45°<br>
      Law of Cosines: a=3, b=4, c=5
    </p>

    <input type="text" id="trigInput" placeholder="Write your trigonometry question here">

    <input type="file" id="trigImageInput" accept="image/*">
    <button onclick="readTrigonometryImage()">Upload Image 📷</button>

    <button onclick="solveTrigonometry()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR PLACEHOLDER
// =====================
function readTrigonometryImage() {
  const file = document.getElementById("trigImageInput").files[0];
  if (!file) return alert("Select image first!");

  alert("OCR feature: Please type your trigonometry question manually for now.");
}

// =====================
// MAIN TRIGONOMETRY SOLVER
// =====================
function solveTrigonometry() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let question = document.getElementById("trigInput").value.trim();

  if (!question) {
    alert("Enter a trigonometry question!");
    return;
  }

  let steps = [];
  let result;

  function parseAngle(input) {
    input = input.replace(/\s+/g, "");
    let isDegree = input.includes("°");
    let num = parseFloat(input.replace("°",""));
    return isDegree ? (num * Math.PI / 180) : num;
  }

  // =====================
  // BASIC FUNCTIONS
  // =====================
  if (/^sin\((.+)\)$/i.test(question)) {
    let match = question.match(/^sin\((.+)\)$/i);
    let raw = match[1];
    let x = parseAngle(raw);

    steps.push(`Given: sin(${raw})`);
    steps.push(`Step 1: Convert angle → ${raw} = ${x.toFixed(4)} radians`);
    steps.push(`Step 2: Apply formula → sin(x)`);

    result = Math.sin(x);

    steps.push(`Step 3: sin(${x.toFixed(4)}) = ${result.toFixed(4)}`);
    steps.push(`Final Answer: ${result.toFixed(4)}`);
  }

  else if (/^cos\((.+)\)$/i.test(question)) {
    let match = question.match(/^cos\((.+)\)$/i);
    let raw = match[1];
    let x = parseAngle(raw);

    steps.push(`Given: cos(${raw})`);
    steps.push(`Step 1: Convert angle → ${raw} = ${x.toFixed(4)} radians`);

    result = Math.cos(x);

    steps.push(`Step 2: cos(${x.toFixed(4)}) = ${result.toFixed(4)}`);
    steps.push(`Final Answer: ${result.toFixed(4)}`);
  }

  else if (/^tan\((.+)\)$/i.test(question)) {
    let match = question.match(/^tan\((.+)\)$/i);
    let raw = match[1];
    let x = parseAngle(raw);

    steps.push(`Given: tan(${raw})`);
    steps.push(`Step 1: Convert angle → ${raw} = ${x.toFixed(4)} radians`);

    result = Math.tan(x);

    steps.push(`Step 2: tan(${x.toFixed(4)}) = ${result.toFixed(4)}`);
    steps.push(`Final Answer: ${result.toFixed(4)}`);
  }

  // =====================
  // INVERSE FUNCTIONS
  // =====================
  else if (/^arcsin\((.+)\)$/i.test(question)) {
    let val = parseFloat(question.match(/^arcsin\((.+)\)$/i)[1]);

    steps.push(`Given: arcsin(${val})`);
    steps.push(`Step 1: Find inverse sine in radians`);

    let rad = Math.asin(val);

    steps.push(`Step 2: Result (radians) = ${rad.toFixed(4)}`);
    steps.push(`Step 3: Convert to degrees`);

    result = (rad * 180/Math.PI).toFixed(2);

    steps.push(`Final Answer: ${result}°`);
    result += "°";
  }

  else if (/^arccos\((.+)\)$/i.test(question)) {
    let val = parseFloat(question.match(/^arccos\((.+)\)$/i)[1]);

    steps.push(`Given: arccos(${val})`);

    let rad = Math.acos(val);

    steps.push(`Step 1: Result (radians) = ${rad.toFixed(4)}`);
    steps.push(`Step 2: Convert to degrees`);

    result = (rad * 180/Math.PI).toFixed(2);

    steps.push(`Final Answer: ${result}°`);
    result += "°";
  }

  else if (/^arctan\((.+)\)$/i.test(question)) {
    let val = parseFloat(question.match(/^arctan\((.+)\)$/i)[1]);

    steps.push(`Given: arctan(${val})`);

    let rad = Math.atan(val);

    steps.push(`Step 1: Result (radians) = ${rad.toFixed(4)}`);
    steps.push(`Step 2: Convert to degrees`);

    result = (rad * 180/Math.PI).toFixed(2);

    steps.push(`Final Answer: ${result}°`);
    result += "°";
  }

  // =====================
  // LAW OF SINES (UPGRADED)
  // =====================
  else if (/law of sines/i.test(question)) {
    let match = question.match(/a\s*=\s*([0-9.]+).*A\s*=\s*([0-9.]+).*B\s*=\s*([0-9.]+)/i);

    if (!match) return alert("Provide a=5, A=30°, B=45°");

    let a = parseFloat(match[1]);
    let A_deg = parseFloat(match[2]);
    let B_deg = parseFloat(match[3]);

    let A = parseAngle(A_deg + "°");
    let B = parseAngle(B_deg + "°");

    steps.push(`Given: a = ${a}, A = ${A_deg}°, B = ${B_deg}°`);

    steps.push(`Step 1: Use Law of Sines`);
    steps.push(`a / sin(A) = b / sin(B)`);

    steps.push(`Step 2: Rearrange formula`);
    steps.push(`b = a × sin(B) / sin(A)`);

    steps.push(`Step 3: Substitute values`);
    steps.push(`b = ${a} × sin(${B_deg}°) / sin(${A_deg}°)`);

    let sinB = Math.sin(B);
    let sinA = Math.sin(A);

    steps.push(`Step 4: sin(${B_deg}°) = ${sinB.toFixed(4)}, sin(${A_deg}°) = ${sinA.toFixed(4)}`);

    let b = (a * sinB / sinA);

    steps.push(`Step 5: Calculate`);
    steps.push(`b = ${(a*sinB).toFixed(4)} / ${sinA.toFixed(4)} = ${b.toFixed(4)}`);

    steps.push(`Final Answer: b ≈ ${b.toFixed(2)}`);

    result = `b ≈ ${b.toFixed(2)}`;
  }

  // =====================
  // LAW OF COSINES (UPGRADED)
  // =====================
  else if (/law of cosines/i.test(question)) {
    let match = question.match(/a\s*=\s*([0-9.]+).*b\s*=\s*([0-9.]+).*c\s*=\s*([0-9.]+)/i);

    if (!match) return alert("Provide a=3, b=4, c=5");

    let a = parseFloat(match[1]);
    let b = parseFloat(match[2]);
    let c = parseFloat(match[3]);

    steps.push(`Given: a=${a}, b=${b}, c=${c}`);

    steps.push(`Step 1: Use Law of Cosines`);
    steps.push(`cos(C) = (a² + b² - c²) / (2ab)`);

    let cosC = (a*a + b*b - c*c)/(2*a*b);

    steps.push(`Step 2: Substitute values`);
    steps.push(`cos(C) = ${cosC.toFixed(4)}`);

    let C = Math.acos(cosC);

    steps.push(`Step 3: Find angle in radians → ${C.toFixed(4)}`);

    let deg = (C * 180/Math.PI);

    steps.push(`Step 4: Convert to degrees → ${deg.toFixed(2)}°`);
    steps.push(`Final Answer: ${deg.toFixed(2)}°`);

    result = deg.toFixed(2) + "°";
  }

  else {
    alert("Supported: sin, cos, tan, arcsin, arccos, arctan, Law of Sines, Law of Cosines.");
    return;
  }

  // =====================
  // OUTPUT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;
  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("trigonometry");
}