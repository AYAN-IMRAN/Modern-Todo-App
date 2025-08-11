// Select DOM elements
const inputBox = document.querySelector("#input_box");
const addBtn = document.querySelector("#add_btn");
const todoContainer = document.querySelector("#todo_container");
const taskCounter = document.querySelector("#task_count");

// Task data array
let todos = [];

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on pressing Enter
inputBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Function to add a task
function addTask() {
  const taskText = inputBox.value.trim();

  // Input validation
  if (taskText === "") {
    alert("⚠️ Task cannot be empty!");
    return;
  }
  if (taskText.length > 60) {
    alert("⚠️ Task is too long! Max 60 characters.");
    return;
  }

  // Create task object
  const task = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  // Add to task list
  todos.push(task);
  inputBox.value = "";
  renderTodos();
}

// Function to render all todos
function renderTodos() {
  todoContainer.innerHTML = "";

  todos.forEach((task) => {
    const todo = document.createElement("div");
    todo.className =
      "todo-item flex items-center justify-between bg-green-200 text-black p-4 rounded-lg shadow-md animate-fadeIn";

    todo.innerHTML = `
      <div class="flex items-center gap-3">
        <input type="checkbox" class="checkbox w-5 h-5" ${task.completed ? "checked" : ""}>
        <p class="todoText text-lg ${task.completed ? "line-through text-gray-500" : ""}">${task.text}</p>
      </div>
      <div class="flex gap-2">
        <button class="edit_btn bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md transition-all">✏️</button>
        <button class="delete_btn bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-all">🗑️</button>
      </div>
    `;

    // Add to container
    todoContainer.appendChild(todo);

    // Complete toggle
    const checkbox = todo.querySelector(".checkbox");
    checkbox.addEventListener("change", () => {
      task.completed = !task.completed;
      renderTodos();
    });

    // Delete task
    const deleteBtn = todo.querySelector(".delete_btn");
    deleteBtn.addEventListener("click", () => {
      todos = todos.filter((t) => t.id !== task.id);
      renderTodos();
    });

    // Edit task
    const editBtn = todo.querySelector(".edit_btn");
    editBtn.addEventListener("click", () => {
      const newTask = prompt("✏️ Edit your task:", task.text);
      if (newTask !== null && newTask.trim() !== "") {
        task.text = newTask.trim();
        renderTodos();
      }
    });
  });

  updateCounter();
}

// Function to update the task count
function updateCounter() {
  const remaining = todos.filter((t) => !t.completed).length;
  taskCounter.textContent = `📌 ${remaining} task${remaining !== 1 ? "s" : ""} remaining`;
}

// Smooth fade-in animation using Tailwind
const style = document.createElement("style");
style.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fadeIn {
    animation: fadeIn 0.3s ease-out;
  }
`;
document.head.appendChild(style);
