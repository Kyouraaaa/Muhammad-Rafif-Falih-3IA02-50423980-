const Storage = {
  async getTasks() {
    const res = await fetch("api/getTasks.php");
    return await res.json();
  },

  async addTask(task) {
    await fetch("api/addTask.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task)
    });
  },

  async updateTask(id, task) {
    await fetch("api/updateTask.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...task })
    });
  },

  async deleteTask(id) {
    await fetch("api/deleteTask.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
  }
};

export default Storage;
