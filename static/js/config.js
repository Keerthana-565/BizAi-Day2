// static/js/config.js
// ONE place to set the API address.
// TODAY: we practise against a mock API.
// DAY 3: change this single line to "http://localhost:8000" (our api-gateway)
// and every fetch in app.js / products.js will automatically point at it.

const API_BASE = "https://jsonplaceholder.typicode.com"; // mock API for customers
const PRODUCTS_API_BASE = "https://dummyjson.com"; // mock API for products (homework)