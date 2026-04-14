// =====================
// LOAD GEOMETRY TOOL UI (LEVEL 3 ENHANCED)
// =====================
function loadGeometryTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Geometry Solver</h3>

    <p class="info-text">
      Examples (write exactly like these):<br>
      Area of rectangle: length=5, width=3<br>
      Perimeter of rectangle: length=7, width=4<br>
      Perimeter of triangle: a=3, b=4, c=5<br>
      Area of circle: radius=7<br>
      Circumference of circle: radius=10
    </p>

    <!-- INPUT -->
    <input type="text" id="geoInput" placeholder="Write your geometry question here">

    <!-- OCR UPLOAD -->
    <input type="file" id="geoImageInput" accept="image/*">
    <button onclick="readGeometryImage()">Upload Image 📷</button>

    <button onclick="solveGeometry()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (IMAGE → TEXT) FOR GEOMETRY
// =====================
function readGeometryImage() {
  const file = document.getElementById("geoImageInput").files[0];
  if (!file) return alert("Select image first!");
  alert("OCR feature: Please type your geometry question manually for now.");
}

// =====================
// MAIN GEOMETRY SOLVER (LEVEL 3 ENHANCED)
// =====================
function solveGeometry() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let question = document.getElementById("geoInput").value.trim();

  if (!question) {
    alert("Enter a geometry question!");
    return;
  }

  let steps = [];
  let result;

  try {
    // =====================
    // RECTANGLE AREA / PERIMETER
    // =====================
    if (/area of rectangle/i.test(question)) {
      let match = question.match(/length\s*=\s*([0-9.]+).*width\s*=\s*([0-9.]+)/i);
      if (!match) throw "Provide length and width, e.g., length=5, width=3";

      let length = parseFloat(match[1]);
      let width = parseFloat(match[2]);

      steps.push(`Given: length = ${length}, width = ${width}`);
      steps.push(`Step 1: Area formula → Area = length × width`);

      result = parseFloat((length * width).toFixed(4));
      steps.push(`Step 2: Area = ${length} × ${width} = ${result}`);
    }

    else if (/perimeter of rectangle/i.test(question)) {
      let match = question.match(/length\s*=\s*([0-9.]+).*width\s*=\s*([0-9.]+)/i);
      if (!match) throw "Provide length and width, e.g., length=5, width=3";

      let length = parseFloat(match[1]);
      let width = parseFloat(match[2]);

      steps.push(`Given: length = ${length}, width = ${width}`);
      steps.push(`Step 1: Perimeter formula → Perimeter = 2 × (length + width)`);

      result = parseFloat((2 * (length + width)).toFixed(4));
      steps.push(`Step 2: Perimeter = 2 × (${length} + ${width}) = ${result}`);
    }

    // =====================
    // TRIANGLE PERIMETER
    // =====================
    else if (/perimeter of triangle/i.test(question)) {
      let match = question.match(/a\s*=\s*([0-9.]+).*b\s*=\s*([0-9.]+).*c\s*=\s*([0-9.]+)/i);
      if (!match) throw "Provide sides a, b, c, e.g., a=3, b=4, c=5";

      let a = parseFloat(match[1]);
      let b = parseFloat(match[2]);
      let c = parseFloat(match[3]);

      steps.push(`Given: a = ${a}, b = ${b}, c = ${c}`);
      steps.push(`Step 1: Perimeter formula → Perimeter = a + b + c`);

      result = parseFloat((a + b + c).toFixed(4));
      steps.push(`Step 2: Perimeter = ${a} + ${b} + ${c} = ${result}`);
    }

    // =====================
    // CIRCLE AREA / CIRCUMFERENCE
    // =====================
    else if (/area of circle/i.test(question)) {
      let match = question.match(/radius\s*=\s*([0-9.]+)/i);
      if (!match) throw "Provide radius, e.g., radius=7";

      let r = parseFloat(match[1]);

      steps.push(`Given: radius = ${r}`);
      steps.push(`Step 1: Area formula → Area = π × radius²`);

      result = parseFloat((Math.PI * r * r).toFixed(4));
      steps.push(`Step 2: Area = π × ${r}² = ${result}`);
    }

    else if (/circumference of circle/i.test(question)) {
      let match = question.match(/radius\s*=\s*([0-9.]+)/i);
      if (!match) throw "Provide radius, e.g., radius=7";

      let r = parseFloat(match[1]);

      steps.push(`Given: radius = ${r}`);
      steps.push(`Step 1: Circumference formula → Circumference = 2 × π × radius`);

      result = parseFloat((2 * Math.PI * r).toFixed(4));
      steps.push(`Step 2: Circumference = 2 × π × ${r} = ${result}`);
    }

    else {
      throw "Currently supported: rectangle area/perimeter, triangle perimeter, circle area/circumference.";
    }

    // =====================
    // SHOW RESULT
    // =====================
    document.getElementById("result").innerText = "Answer: " + result;
    document.getElementById("steps").innerHTML =
      "<h4>Step-by-step solution:</h4>" +
      steps.map(s => `<p>${s}</p>`).join("");

    recordUsage("geometry");
  }
  catch (e) {
    document.getElementById("result").innerText = "❌ " + e;
    document.getElementById("steps").innerHTML = "";
  }
}