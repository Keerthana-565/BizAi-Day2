// static/js/products.js
// Homework (section 9 of the workbook):
//   1. Fetch products from a mock endpoint, render with loading + error states.
//   2. Add live search on the products page.
//   3. Add a Refresh button that re-runs the fetch.

const searchBox = document.querySelector("#productSearch");
const tbody = document.querySelector("#productRows");
const refreshBtn = document.querySelector("#refreshBtn");

// ---------- Same 6-step fetch recipe, applied to products ----------
async function loadProducts() {
  tbody.innerHTML = `<tr><td colspan="3" class="status-msg">Loading...</td></tr>`; // 1. loading

  try {
    const res = await fetch(`${PRODUCTS_API_BASE}/products?limit=15`); // 2. request
    if (!res.ok) throw new Error("Server " + res.status);              // 3. check ok
    const data = await res.json();                                     // 4. parse JSON
    const products = data.products;

    tbody.innerHTML = products.map(p => `
      <tr>
        <td>${p.title}</td>
        <td>$${p.price}</td>
        <td>${p.category}</td>
      </tr>`
    ).join("");                                                         // 5. render

  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="3" class="error-msg">Could not load products.</td></tr>`; // 6. error
    console.error(err);
  }
}

loadProducts();

// ---------- Live search ----------
searchBox.addEventListener("input", () => {
  const term = searchBox.value.toLowerCase();
  const rows = document.querySelectorAll("#productRows tr");
  rows.forEach(row => {
    const match = row.textContent.toLowerCase().includes(term);
    row.style.display = match ? "" : "none";
  });
});

// ---------- Refresh button re-runs the fetch ----------
refreshBtn.addEventListener("click", () => {
  loadProducts();
});