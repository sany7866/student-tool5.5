// =====================
// LOAD ALGEBRA ADVANCED TOOL
// =====================
function loadAlgebraAdvancedTool() {
  document.getElementById("tool-area").innerHTML = `
    <h2>🔥 Advanced Algebra ULTRA PRO</h2>

    <p><b>Examples:</b> 2x+y=5 , x-y=1 | x^2+5x+6 | y=2x+1 | (x+2)(x+3)</p>

    <hr>

    <button onclick="loadSimultaneousUI()">2 Variable</button>
    <button onclick="loadQuadraticUI()">Quadratic</button>
    <button onclick="loadGraphUI()">Graph</button>
    <button onclick="loadFactorizationTool()">Factorization</button>
    <button onclick="loadExpansionTool()">Expansion</button>

    <div id="algebra-sub-tool" style="margin-top:20px;"></div>
  `;
}

//////////////////////////////////////////////////////
// ✅ 2 VARIABLE
//////////////////////////////////////////////////////
function loadSimultaneousUI() {
  document.getElementById("algebra-sub-tool").innerHTML = `
    <h3>2 Variable Solver</h3>
    <p><b>Example:</b> 2x+y=5 , x-y=1</p>

    <input id="eq1" placeholder="2x+y=5">
    <input id="eq2" placeholder="x-y=1">

    <button onclick="solveSimultaneous()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

function parseEquation(eq){
  eq = eq.replace(/\s+/g,"");

  let match = eq.match(/([\-]?\d*)x([+\-]?\d*)y=([\-]?\d+)/);
  if(!match) return null;

  let a = match[1] === "" || match[1] === "+" ? 1 :
          match[1] === "-" ? -1 : parseInt(match[1]);

  let b = match[2] === "" || match[2] === "+" ? 1 :
          match[2] === "-" ? -1 : parseInt(match[2]);

  let c = parseInt(match[3]);

  return {a,b,c};
}

function solveSimultaneous() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let e1 = parseEquation(document.getElementById("eq1").value);
  let e2 = parseEquation(document.getElementById("eq2").value);

  if(!e1 || !e2){
    document.getElementById("result").innerText="❌ Invalid format";
    return;
  }

  let D = e1.a*e2.b - e2.a*e1.b;
  if(D === 0){
    document.getElementById("result").innerText="❌ No unique solution";
    return;
  }

  let Dx = e1.c*e2.b - e2.c*e1.b;
  let Dy = e1.a*e2.c - e2.a*e1.c;

  let x = Dx/D;
  let y = Dy/D;

  document.getElementById("result").innerText=`✅ x=${x}, y=${y}`;

  document.getElementById("steps").innerHTML=`
    Step 1: ${e1.a}x + ${e1.b}y = ${e1.c}<br>
    Step 2: ${e2.a}x + ${e2.b}y = ${e2.c}<br><br>
    Step 3: D = ${D}<br>
    Step 4: Dx=${Dx}, Dy=${Dy}<br>
    Step 5: x=${x}, y=${y}
  `;
}

//////////////////////////////////////////////////////
// ✅ QUADRATIC
//////////////////////////////////////////////////////
function loadQuadraticUI(){
  document.getElementById("algebra-sub-tool").innerHTML=`
    <h3>Quadratic Solver</h3>
    <p><b>Example:</b> x^2+5x+6</p>

    <input id="quad" placeholder="x^2+5x+6">
    <button onclick="solveQuadratic()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

function solveQuadratic(){
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let input = document.getElementById("quad").value.replace(/\s+/g,"");

  let match = input.match(/([\-]?\d*)x\^2([+\-]\d*)x([+\-]\d+)/);
  if(!match){
    document.getElementById("result").innerText="❌ Invalid format";
    return;
  }

  let a = match[1]===""?1:parseInt(match[1]);
  let b = parseInt(match[2]);
  let c = parseInt(match[3]);

  let D = b*b - 4*a*c;

  let x1 = (-b + Math.sqrt(D))/(2*a);
  let x2 = (-b - Math.sqrt(D))/(2*a);

  document.getElementById("result").innerText=`✅ x=${x1}, x=${x2}`;

  document.getElementById("steps").innerHTML=`
    Step 1: a=${a}, b=${b}, c=${c}<br>
    Step 2: D=${D}<br>
    Step 3: Formula (-b ± √D)/2a<br>
    Step 4: x=${x1}, ${x2}
  `;
}

//////////////////////////////////////////////////////
// ✅ GRAPH (DYNAMIC)
//////////////////////////////////////////////////////
function loadGraphUI(){
  document.getElementById("algebra-sub-tool").innerHTML=`
    <h3>Graph</h3>
    <p><b>Example:</b> y=2x+1</p>

    <input id="graphInput" placeholder="y=2x+1">
    <button onclick="drawGraph()">Plot</button>

    <canvas id="graph" width="300" height="200" style="border:1px solid"></canvas>
  `;
}

function drawGraph(){
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let input = document.getElementById("graphInput").value;

  let match = input.match(/y=([\-0-9]+)x([\+\-][0-9]+)/);
  if(!match){
    alert("Invalid format");
    return;
  }

  let m = parseInt(match[1]);
  let c = parseInt(match[2]);

  let canvas = document.getElementById("graph");
  let ctx = canvas.getContext("2d");

  ctx.clearRect(0,0,300,200);

  ctx.beginPath();

  for(let x=0;x<=300;x++){
    let y = m*(x/30) + c;
    let py = 150 - y*20;

    if(x===0) ctx.moveTo(x,py);
    else ctx.lineTo(x,py);
  }

  ctx.stroke();
}

//////////////////////////////////////////////////////
// ✅ FACTORIZATION (REAL FIXED)
//////////////////////////////////////////////////////
function loadFactorizationTool(){
  document.getElementById("algebra-sub-tool").innerHTML=`
    <h3>Factorization</h3>
    <p><b>Example:</b> x^2+5x+6</p>

    <input id="factorInput" placeholder="x^2+5x+6">
    <button onclick="solveFactorization()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

function solveFactorization() {
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let input = document.getElementById("factorInput").value.replace(/\s+/g,"");

  let match = input.match(/x\^2([+\-]\d*)x([+\-]\d+)/);
  if(!match){
    document.getElementById("result").innerText="❌ Invalid format";
    return;
  }

  let b = parseInt(match[1]);
  let c = parseInt(match[2]);

  for(let i=-Math.abs(c); i<=Math.abs(c); i++){
    if(i!==0 && c % i === 0){
      let j = c/i;

      if(i+j === b){
        document.getElementById("result").innerText =
          `✅ (x+${i})(x+${j})`;

        document.getElementById("steps").innerHTML =
          `Find numbers: ${i} & ${j} (sum=${b}, product=${c})`;

        return;
      }
    }
  }

  document.getElementById("result").innerText="❌ Cannot factorize";
}

//////////////////////////////////////////////////////
// ✅ EXPANSION
//////////////////////////////////////////////////////
function loadExpansionTool(){
  document.getElementById("algebra-sub-tool").innerHTML=`
    <h3>Expansion</h3>
    <p><b>Example:</b> (x+2)(x+3)</p>

    <input id="expandInput">
    <button onclick="solveExpansion()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

function solveExpansion(){
  if (!canUseTool("advanced-algebra")) return;

recordUsage("advanced-algebra");
  let expr = document.getElementById("expandInput").value;

  let match = expr.match(/\(x([+\-]\d+)\)\(x([+\-]\d+)\)/);
  if(!match){
    document.getElementById("result").innerText="❌ Invalid format";
    return;
  }

  let a = parseInt(match[1]);
  let b = parseInt(match[2]);

  let result = `x^2+${a+b}x+${a*b}`;

  document.getElementById("result").innerText=`✅ ${result}`;
  document.getElementById("steps").innerText=
    `FOIL: x*x + x*${b} + ${a}*x + ${a*b}`;
}