import { save } from "./storage.js";
import Todo from "./todo.js";

export function renderProjects(projects, currentProjectId, setCurrentProject) {
  const projectList = document.getElementById("projectList");
  projectList.innerHTML = "";

  projects.forEach((project) => {
    const li = document.createElement("li");
    li.textContent = project.name;
    if (project.id === currentProjectId) {
      li.style.fontWeight = "bold";
    }

    li.addEventListener("click", () => {
      setCurrentProject(project.id);
    });

    projectList.appendChild(li);
  });
}

export function renderTodos(project, updateProjects) {
  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";
  document.getElementById("projectTitle").textContent = project.name;

  project.todos.forEach((todo) => {
    const card = document.createElement("div");
    card.classList.add("todo-card");
    if (todo.completed) card.classList.add("done");

    card.innerHTML = `
      <h3>${todo.title}</h3>
      <p>Due: ${todo.dueDate}</p>
      <p>Priority: ${todo.priority}</p>
      <button class="toggle">Toggle</button>
      <button class="delete">Delete</button>
    `;

    // Toggle complete
    card.querySelector(".toggle").addEventListener("click", () => {
      todo.completed = !todo.completed;
      updateProjects();
    });

    // Delete
    card.querySelector(".delete").addEventListener("click", () => {
      project.todos = project.todos.filter((t) => t.id !== todo.id);
      updateProjects();
    });

    todoList.appendChild(card);
  });
}

export function bindButtons(projects, currentProjectId, updateProjects) {
  document.getElementById("newTodoBtn").addEventListener("click", () => {
    const title = prompt("Todo title?");
    const description = prompt("Description?");
    const dueDate = prompt("Due date? (YYYY-MM-DD)");
    const priority = prompt("Priority? (Low/Medium/High)");

    if (title) {
      const project = projects.find((p) => p.id === currentProjectId);
      project.todos.push(Todo(title, description, dueDate, priority));
      updateProjects();
    }
  });

  document.getElementById("newProjectBtn").addEventListener("click", () => {
    const name = prompt("Project name?");
    if (name) {
      projects.push({ id: crypto.randomUUID(), name, todos: [] });
      updateProjects(projects[projects.length - 1].id);
    }
  });
}
