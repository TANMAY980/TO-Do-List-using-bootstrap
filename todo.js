const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

render();

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
};


function addTodo() {
  const text = input.value.trim();
  if (text === "") return;

  todos.push(text);
  saveTodos();
  render();
  input.value = "";
  input.focus();
};

function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  render();
}

function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className ="list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `${todo}<button class="btn btn-danger btn-sm">Delete</button>`;
    li.querySelector("button").addEventListener("click", () =>deleteTodo(index));
    list.appendChild(li);
  });
}

addBtn.addEventListener("click", addTodo);

input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") addTodo();
});
