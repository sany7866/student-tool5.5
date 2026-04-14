console.log("Tools Control Loaded ✅");

// =====================
// CONFIG
// =====================
const WAIT_TIME = 20000; // 20 sec

const LIMITS = {
  basic: Infinity,
  advanced: 5
};

// =====================
// TOOL LIST
// =====================
const ADVANCED_TOOLS = [
  "algebra-advanced",
  "trigonometry",
  "calculus",
  "statistics"
];

const BASIC_TOOLS = [
  "algebra",
  "arithmetic",
  "geometry"
];

// =====================
// USER SYSTEM
// =====================
function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// =====================
// GUEST STORAGE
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
// 🔥 MAIN ACCESS CONTROL
// =====================
function canUseTool(toolName) {

  if (toolName === "percentage") return true;

  const isAdvanced = ADVANCED_TOOLS.includes(toolName);
  const limit = isAdvanced ? LIMITS.advanced : LIMITS.basic;

  let guest = getGuestData();

  let used = guest.usage[toolName] || 0;
  let lastTime = guest.lastUsed[toolName] || 0;

  updateUsageUI(used, limit);

  // ✅ UNDER LIMIT
  if (used < limit) {
    document.getElementById("limitMsg").innerText = "";
    return true;
  }

  // ⏳ WAIT SYSTEM
  let diff = Date.now() - lastTime;

  if (diff < WAIT_TIME) {
    let remain = Math.ceil((WAIT_TIME - diff) / 1000);

    showLimitMessage(remain);
    return false;
  }

  document.getElementById("limitMsg").innerText = "";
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

  updateUsageUI(guest.usage[toolName], LIMITS.advanced);
}

// =====================
// 🔥 COUNTDOWN TIMER
// =====================
let countdownInterval = null;

function showLimitMessage(seconds) {
  let el = document.getElementById("limitMsg");
  if (!el) return;

  if (countdownInterval) clearInterval(countdownInterval);

  let timeLeft = seconds;

  el.innerText = `⏳ Limit reached! Wait ${timeLeft}s`;

  countdownInterval = setInterval(() => {
    timeLeft--;

    if (timeLeft <= 0) {
      clearInterval(countdownInterval);
      el.innerText = "✅ You can solve again!";
      return;
    }

    el.innerText = `⏳ Wait ${timeLeft}s to continue`;
  }, 1000);
}

// =====================
// 🔥 USAGE COUNTER
// =====================
function updateUsageUI(used, limit) {
  let el = document.getElementById("usageCounter");
  if (!el) return;

  if (limit === Infinity) {
    el.innerText = "Unlimited";
  } else {
    el.innerText = `Usage: ${Math.min(used, limit)}/${limit}`;
  }
}

// =====================
// UI LOCK SYSTEM
// =====================
function updateToolUI() {
  const tools = document.querySelectorAll("[data-tool]");

  tools.forEach(btn => {
    const tool = btn.dataset.tool;

    if (canUseTool(tool)) {
      btn.classList.remove("locked");
      btn.disabled = false;
    } else {
      btn.classList.add("locked");
      btn.disabled = true;
    }
  });
}

// =====================
// PLAN SYSTEM
// =====================
function openPlanModal() {
  document.getElementById('planModal').style.display = 'flex';
}

function closePlanModal() {
  document.getElementById('planModal').style.display = 'none';
}

function selectPlan(type, duration, price) {
  let user = getUser();

  if (!user) {
    alert("⚠️ Please login first");
    return;
  }

  user.plan = type;
  user.planDuration = duration;
  user.planPrice = price;
  user.planActivated = false;

  saveUser(user);

  alert(`✅ ${type.toUpperCase()} Plan Selected (${duration}) - $${price}`);

  document.getElementById('paymentArea').innerHTML =
    `<p>💳 Complete Payment: $${price}</p>`;

  updateToolUI();
}