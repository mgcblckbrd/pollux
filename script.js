const tasks = [];

const taskInput = document.querySelector(".taskInput");
const addBtn = document.querySelector(".addBtn");
const taskList = document.querySelector(".taskList");

function renderTasks(array) {
  taskList.innerHTML = "";
  for (let i = 0; i < array.length; i++) {
    const li = document.createElement("li");
    li.textContent = array[i];
    taskList.appendChild(li);
  }
}

function addTask() {
  if (taskInput.value.trim()) {
    tasks.push(taskInput.value);
    taskInput.value = "";
    renderTasks(tasks);
  }
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
