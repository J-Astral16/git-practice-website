const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No tasks yet. Add your first task above.";
    taskList.appendChild(emptyMessage);
  } else {
    tasks.forEach((task, index) => {
      const listItem = document.createElement("li");
      listItem.className = "task-item";

      const taskText = document.createElement("span");
      taskText.textContent = task;

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", () => {
        tasks.splice(index, 1);
        renderTasks();
      });

      listItem.append(taskText, deleteButton);
      taskList.appendChild(listItem);
    });
  }

  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newTask = taskInput.value.trim();

  if (newTask === "") {
    return;
  }

  tasks.push(newTask);
  taskInput.value = "";
  renderTasks();
  taskInput.focus();
});

renderTasks();
