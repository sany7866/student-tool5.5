console.log("Main JS Loaded ✅");
// loadPage()
// loadTool()
// solveAlgebra()
// solvePercentage()
// initNav()

// =====================
// CONFIG
// =====================
const WAIT_TIME = 20000; // 20 sec
const LIMIT = 5; // same for all tools

// ALL TOOLS (except percentage)
const ALL_TOOLS = [
  "algebra",
  "arithmetic",
  "geometry",
  "advanced-algebra",
  "trigonometry",
  "calculus",
  "statistics"
];

// =====================
// GUEST DATA
// =====================
function getGuestData() {
  let data = JSON.parse(localStorage.getItem("guestUsage") || "{}");
  if (!data.usage) data.usage = {};
  if (!data.lastUsed) data.lastUsed = {};
  return data;
}

function saveGuestData(data) {
  localStorage.setItem("guestUsage", JSON.stringify(data));
}

// =====================
// MAIN ACCESS CONTROL 🔥
// =====================
function canUseTool(toolName) {

  // ✅ Unlimited tool
  if (toolName === "percentage") return true;

  let guest = getGuestData();

  let used = guest.usage[toolName] || 0;
  let lastTime = guest.lastUsed[toolName] || 0;

  // ✅ First 5 free
  if (used < LIMIT) return true;

  // ⏳ Wait system
  let diff = Date.now() - lastTime;

  if (diff < WAIT_TIME) {
    let remain = Math.ceil((WAIT_TIME - diff) / 1000);
    showLimitMessage(`⏳ Wait ${remain}s to continue`);
    return false;
  }

  return true;
}

// =====================
// RECORD USAGE
// =====================
function recordUsage(toolName) {

  if (toolName === "percentage") return;

  let guest = getGuestData();

  guest.usage[toolName] = (guest.usage[toolName] || 0) + 1;
  guest.lastUsed[toolName] = Date.now();

  saveGuestData(guest);
}

// =====================
// MESSAGE UI
// =====================
function showLimitMessage(msg) {
  let el = document.getElementById("limitMsg");

  if (el) {
    el.innerText = msg;
  } else {
    alert(msg);
  }
}

// =====================
// LOAD COMMENTS ON PAGE LOAD
// =====================
window.addEventListener("load", function(){
  loadComments();
});

function loadComments(){
  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  let html = "";

  comments.forEach((c, index)=>{
    html += `
      <div class="comment-box">
        <strong>${c.name}</strong><br>
        <p>${c.text}</p>
        <button onclick="deleteComment(${index})">❌ Delete</button>
      </div>
    `;
  });

  document.getElementById("commentsList").innerHTML = html;
}

// =====================
// ADD COMMENT
// =====================
function addComment(){
  let name = document.getElementById("commentName").value.trim();
  let text = document.getElementById("commentText").value.trim();

  if(!name || !text){
    alert("Enter name and problem!");
    return;
  }

  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.push({name, text});

  localStorage.setItem("comments", JSON.stringify(comments));

  document.getElementById("commentName").value = "";
  document.getElementById("commentText").value = "";

  loadComments();
}

// =====================
// DELETE COMMENT
// =====================
function deleteComment(index){
  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.splice(index,1);

  localStorage.setItem("comments", JSON.stringify(comments));

  loadComments();
}