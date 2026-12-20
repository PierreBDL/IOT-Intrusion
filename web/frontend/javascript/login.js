const btn = document.getElementById("form-submit-btn");
const errorEl = document.getElementById("login-error");

btn.addEventListener("click", async () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (data.success) {
        localStorage.setItem("token", data.payload)
        window.location.href = `/?payload=${data.payload}`;
    } else {
        const errorEl = document.getElementById("login-error");
        errorEl.textContent = data.details;
        errorEl.classList.remove("hidden");
    }
});