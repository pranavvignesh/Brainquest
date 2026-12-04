// BrainQuest Authentication Page Logic

const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const nameField = document.getElementById("name-field");
const authName = document.getElementById("auth-name");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authForm = document.getElementById("auth-form");
const authSubmit = document.getElementById("auth-submit");
const authFeedback = document.getElementById("auth-feedback");
const authSwitchHint = document.getElementById("auth-switch-hint");
const serverWarning = document.getElementById("server-warning");

let mode = "login"; // "login" | "register"

function setMode(nextMode) {
  mode = nextMode;
  const isRegister = mode === "register";

  tabLogin.classList.toggle("is-active", !isRegister);
  tabRegister.classList.toggle("is-active", isRegister);
  tabLogin.setAttribute("aria-selected", String(!isRegister));
  tabRegister.setAttribute("aria-selected", String(isRegister));

  nameField.classList.toggle("hidden", !isRegister);
  authPassword.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
  authSubmit.textContent = isRegister ? "Create Account & Continue" : "Sign In to Account";

  authSwitchHint.innerHTML = isRegister
    ? 'Already have an account? <button id="switch-mode-btn" type="button" class="link-btn">Sign in instead</button>'
    : 'No account yet? <button id="switch-mode-btn" type="button" class="link-btn">Create one now</button>';

  document.getElementById("switch-mode-btn").addEventListener("click", () => {
    setMode(isRegister ? "login" : "register");
  });

  hideFeedback();
}

function showFeedback(message, isError = true) {
  authFeedback.textContent = message;
  authFeedback.className = `auth-alert ${isError ? "auth-alert-error" : "auth-alert-ok"}`;
}

function hideFeedback() {
  authFeedback.className = "auth-alert hidden";
  authFeedback.textContent = "";
}

async function checkServerAndSession() {
  if (window.location.protocol === "file:") {
    serverWarning.classList.remove("hidden");
    return;
  }

  try {
    const res = await fetch("/api/me");
    if (res.ok) {
      window.location.href = "index.html";
      return;
    }
  } catch {
    serverWarning.classList.remove("hidden");
  }
}

tabLogin.addEventListener("click", () => setMode("login"));
tabRegister.addEventListener("click", () => setMode("register"));

document.getElementById("switch-mode-btn").addEventListener("click", () => {
  setMode(mode === "login" ? "register" : "login");
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideFeedback();

  const name = authName.value.trim();
  const email = authEmail.value.trim().toLowerCase();
  const password = authPassword.value;

  if (mode === "register" && name.length < 2) {
    showFeedback("Please enter your full name (at least 2 characters).");
    authName.focus();
    return;
  }

  if (!email.includes("@") || !email.split("@")[1]?.includes(".")) {
    showFeedback("Please enter a valid email address.");
    authEmail.focus();
    return;
  }

  if (password.length < 6) {
    showFeedback("Password must be at least 6 characters.");
    authPassword.focus();
    return;
  }

  const endpoint = mode === "register" ? "/api/register" : "/api/login";
  const payload = mode === "register" ? { name, email, password } : { email, password };

  authSubmit.disabled = true;
  authSubmit.textContent = mode === "register" ? "Creating Account..." : "Signing In...";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) {
      showFeedback(data.error || "Authentication failed.");
      if (res.status === 404 && mode === "login") {
        // Helpful prompt to switch to Create Account while keeping their email
        setTimeout(() => {
          authSwitchHint.innerHTML =
            'No ID found for this email. <button id="switch-mode-btn" type="button" class="link-btn">Create Account with this email</button>';
          document.getElementById("switch-mode-btn").addEventListener("click", () => {
            setMode("register");
            authName.focus();
          });
        }, 50);
      }
      authSubmit.disabled = false;
      authSubmit.textContent = mode === "register" ? "Create Account & Continue" : "Sign In to Account";
      return;
    }

    showFeedback(`Welcome, ${data.user.name} (${data.user.accountId}). Redirecting...`, false);
    window.setTimeout(() => {
      window.location.href = "index.html";
    }, 550);
  } catch {
    showFeedback("Could not reach the BrainQuest backend. Start server.py first.");
    authSubmit.disabled = false;
    authSubmit.textContent = mode === "register" ? "Create Account & Continue" : "Sign In to Account";
  }
});

checkServerAndSession();
