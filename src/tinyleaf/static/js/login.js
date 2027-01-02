(() => {
  const zh = navigator.language?.startsWith("zh");
  const text = zh ? {
    title: "需要身份验证",
    hint: "输入服务器访问令牌以打开本地工作区。",
    label: "访问令牌",
    submit: "登录",
    pending: "正在登录…",
    invalid: "令牌无效",
    failed: "登录失败，请重试。",
    security: "令牌仅用于本次登录请求，不会在此页面保存。",
  } : {
    title: "Authentication required",
    hint: "Enter the server access token to open your local workspace.",
    label: "Access token",
    submit: "Sign in",
    pending: "Signing in…",
    invalid: "Invalid token",
    failed: "Sign-in failed. Please try again.",
    security: "The token is used only for this sign-in request. It is not stored by this page.",
  };
  document.documentElement.lang = zh ? "zh" : "en";
  document.getElementById("login-title").textContent = text.title;
  document.getElementById("login-hint").textContent = text.hint;
  document.getElementById("login-label").textContent = text.label;
  document.getElementById("login-submit").textContent = text.submit;
  document.getElementById("login-security").textContent = text.security;

  const form = document.getElementById("login-form");
  const input = document.getElementById("login-token");
  const error = document.getElementById("login-error");
  const submit = document.getElementById("login-submit");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    submit.disabled = true;
    submit.textContent = text.pending;
    const token = input.value;
    input.value = "";
    try {
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({token}),
      });
      if (!response.ok) {
        error.textContent = response.status === 401 ? text.invalid : text.failed;
        input.focus();
        return;
      }
      window.location.replace("/");
    } catch {
      error.textContent = text.failed;
      input.focus();
    } finally {
      submit.disabled = false;
      submit.textContent = text.submit;
    }
  });
})();
