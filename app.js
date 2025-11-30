let todoList = JSON.parse(localStorage.getItem("todos")) || [];

// Load existing todos
window.onload = function () {
  renderTodos();
};

function addTodo() {
  const input = document.getElementById("todoInput");
  const task = input.value.trim();

  if (task === "") return alert("Please enter a task!");

  todoList.push({ text: task, completed: false });
  input.value = "";

  saveTodos();
  renderTodos();
}

function renderTodos() {
  const ul = document.getElementById("todoList");
  ul.innerHTML = "";

  todoList.forEach((todo, index) => {
    const li = document.createElement("li");

    li.className = todo.completed ? "completed" : "";

    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${todo.text}</span>
      <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
    `;

    ul.appendChild(li);
  });
}

function toggleComplete(index) {
  todoList[index].completed = !todoList[index].completed;
  saveTodos();
  renderTodos();
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  saveTodos();
  renderTodos();
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todoList));
}
