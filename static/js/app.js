// static/js/app.js
// Day 2 practice: DOM selection, events, and the 6-step fetch recipe.

// ---------- 1. DOM elements ----------
const searchBox = document.querySelector("#search");
const tbody = document.querySelector("#customerRows");
const form = document.querySelector("#addForm");
const themeBtn = document.querySelector("#themeToggle");

// ---------- 2. Load customers from the mock API (the 6-step fetch recipe) ----------
async function loadCustomers() {
  tbody.innerHTML = `<tr><td colspan="3" class="status-msg">Loading...</td></tr>`; // 1. loading

  try {
    const res = await fetch(`${API_BASE}/users`);                 // 2. request
    if (!res.ok) throw new Error("Server " + res.status);         // 3. check ok
    const customers = await res.json();                           // 4. parse JSON

    tbody.innerHTML = customers.map(c => `                        
      <tr>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.phone || ""}</td>
      </tr>`
    ).join("");                                                    // 5. render

  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="3" class="error-msg">Could not load customers.</td></tr>`; // 6. error
    console.error(err);
  }
}

loadCustomers();

// ---------- 3. Live search (filters rows already on the page) ----------
searchBox.addEventListener("input", () => {              // "input" = every keystroke
  const term = searchBox.value.toLowerCase();
  const rows = document.querySelectorAll("#customerRows tr");
  rows.forEach(row => {
    const match = row.textContent.toLowerCase().includes(term);
    row.style.display = match ? "" : "none";
  });
});

// ---------- 4. Add customer form ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();                          // stop the default page reload

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();

  if (!name || !email) {
    alert("Name and email required");
    return;
  }

  // Day 3+: this becomes a real POST once business-service exists, e.g.
  // await fetch(`${API_BASE}/customers`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ name, email }),
  // });
  console.log("New customer:", name, email);

  form.reset();
});

// ---------- 5. Dark mode remembered across refresh ----------
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});