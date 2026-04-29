const API = "http://localhost:5000/api/colors";

const form = document.getElementById("form");
const list = document.getElementById("list");
const search = document.getElementById("search");
const submitBtn = document.getElementById("submitBtn");

let colors = [];
let editId = null;

// Load colors
async function loadColors() {
  const res = await fetch(API);
  colors = await res.json();
  display(colors);
}

// Display
function display(data) {
  list.innerHTML = "";

  data.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <div class="box" style="background:${c.hex}"></div>
      <span>${c.name}</span>
      <div class="actions">
        <button onclick="editColor('${c.id}')">Edit</button>
        <button onclick="deleteColor('${c.id}')">Delete</button>
      </div>
    `;

    list.appendChild(div);
  });
}

// Add / Update
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const hex = document.getElementById("hex").value;

  if (editId) {
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, hex })
    });

    editId = null;
    submitBtn.textContent = "Add";
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, hex })
    });
  }

  form.reset();
  loadColors();
});

// Edit
function editColor(id) {
  const c = colors.find(x => x.id === id);

  document.getElementById("name").value = c.name;
  document.getElementById("hex").value = c.hex;

  editId = id;
  submitBtn.textContent = "Update";
}

// Delete
async function deleteColor(id) {
  if (!confirm("Delete this color?")) return;

  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadColors();
}

// Search
search.addEventListener("input", () => {
  const val = search.value.toLowerCase();
  const filtered = colors.filter(c =>
    c.name.toLowerCase().includes(val)
  );
  display(filtered);
});

// Start
loadColors();