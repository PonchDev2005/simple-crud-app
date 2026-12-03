const SERVER = "https://simple-crud-app-kvly.onrender.com";
const API = `${SERVER}/api/items`;


const form = document.getElementById("form");
const typeEl = document.getElementById("type");
const titleEl = document.getElementById("title");
const fileEl = document.getElementById("file");
const urlEl = document.getElementById("url");
const listEl = document.getElementById("list");

const LABELS = { task: "Task", video: "Video", book: "Գիրք" };

async function load() {
  const res = await fetch(API);
  const items = await res.json();
  listEl.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "box item";

    const left = document.createElement("div");
    left.innerHTML = `<span class="tag">${LABELS[item.type] || item.type}</span><strong>${item.title}</strong>`;

    const links = document.createElement("div");
    links.className = "links";
    if (item.file_path) {
      links.innerHTML += `<a href="${SERVER}${item.file_path}" target="_blank">Բացել ֆայլը</a>`;
    }
    if (item.url) {
      links.innerHTML += `<a href="${item.url}" target="_blank">Բացել հղումը</a>`;
    }
    if (links.innerHTML) left.appendChild(links);

    const btns = document.createElement("div");
    btns.className = "btns";

    const editBtn = document.createElement("button");
    editBtn.className = "btn-edit";
    editBtn.textContent = "Փոխել";
    editBtn.onclick = async () => {
      const nextTitle = prompt("Նոր վերնագիրը՝", item.title);
      if (!nextTitle || !nextTitle.trim()) return;
      const nextUrl = prompt("Նոր հղումը՝", item.url || "");
      await fetch(`${API}/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: nextTitle, url: nextUrl ?? item.url })
      });
      load();
    };

    const delBtn = document.createElement("button");
    delBtn.className = "btn-del";
    delBtn.textContent = "Ջնջել";
    delBtn.onclick = async () => {
      await fetch(`${API}/${item.id}`, { method: "DELETE" });
      load();
    };

    btns.appendChild(editBtn);
    btns.appendChild(delBtn);
    card.appendChild(left);
    card.appendChild(btns);
    listEl.appendChild(card);
  });
}

form.onsubmit = async (e) => {
  e.preventDefault();
  const data = new FormData();
  data.append("title", titleEl.value.trim());
  data.append("type", typeEl.value);
  data.append("url", urlEl.value.trim());
  if (fileEl.files[0]) data.append("file", fileEl.files[0]);

  await fetch(API, { method: "POST", body: data });
  form.reset();
  load();
};

load();
