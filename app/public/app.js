const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

async function loadTodos() {
  const response = await fetch("/api/todos");
  const todos = await response.json();

  list.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");

    if (todo.completed) {
      li.classList.add("completed");
    }

    const title = document.createElement("span");
    title.textContent = todo.title;

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeButton = document.createElement("button");
    completeButton.className = "complete";
    completeButton.textContent = todo.completed ? "Undo" : "Done";

    completeButton.onclick = async () => {
      await fetch(`/api/todos/${todo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: !todo.completed
        })
      });

      loadTodos();
    };

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";

    deleteButton.onclick = async () => {
      await fetch(`/api/todos/${todo.id}`, {
        method: "DELETE"
      });

      loadTodos();
    };

    actions.append(completeButton, deleteButton);
    li.append(title, actions);
    list.appendChild(li);
  });
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  const title = input.value.trim();

  if (!title) return;

  await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTodos();
});

async function loadEnvironment() {
  const response = await fetch("/health");
  const data = await response.json();

  document.getElementById("environment").textContent =
    `Environment: ${data.environment}`;
}

loadTodos();
loadEnvironment();