import Storage from "./storage.js";

let tasks = [];
let editTaskId = null;

/*RENDER TASK*/
async function renderTasks() {
  taskList.innerHTML = "";

  tasks = await Storage.getTasks();

  tasks.forEach(t => {
    const cat = categories.find(c => c.id == t.category);

    taskList.innerHTML += `
      <li class="task">
        <strong>${t.title}</strong>
        <small>${cat?.name ?? "-"} • ${t.due_date ?? "-"}</small>

        <div class="actions">
          <button onclick="openEdit(${t.id})">Edit</button>
          <button onclick="removeTask(${t.id})">Hapus</button>
        </div>
      </li>
    `;
  });
}

/*TAMBAH TASK*/
saveTask.onclick = async () => {
  if (!title.value.trim()) return;

  await Storage.addTask({
    title: title.value,
    description: description.value,
    due_date: dueDate.value,
    category: categorySelect.value,
    status: "pending"
  });

  title.value = "";
  description.value = "";
  dueDate.value = "";

  renderTasks();
};

/*EDIT TASK*/
function openEdit(id) {
  const t = tasks.find(t => t.id == id);
  if (!t) return;

  editTaskId = id;

  editTitle.value = t.title;
  editDescription.value = t.description;
  editDueDate.value = t.due_date;
  editCategory.value = t.category;

  openModal("taskModal");
}

updateTask.onclick = async () => {
  await Storage.updateTask(editTaskId, {
    title: editTitle.value,
    description: editDescription.value,
    due_date: editDueDate.value,
    category: editCategory.value
  });

  closeModal("taskModal");
  renderTasks();
};

/* HAPUS TASK*/
async function removeTask(id) {
  if (!confirm("Yakin ingin menghapus task ini?")) return;

  await Storage.deleteTask(id);
  renderTasks();
}

/*INIT*/
renderTasks();
