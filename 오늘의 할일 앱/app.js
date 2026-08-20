const STORAGE_KEY = "today-tasks-v1";

const seedTasks = [
  { id: 1, text: "아침에 물 한 잔 마시기", completed: true },
  { id: 2, text: "집중해서 중요한 일 먼저 끝내기", completed: false },
  { id: 3, text: "점심 산책 20분 하기", completed: false },
  { id: 4, text: "나를 위한 작은 휴식 만들기", completed: false }
];

let tasks = loadTasks();
let currentFilter = "all";

const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const emptyTitle = document.querySelector("#emptyTitle");
const taskCount = document.querySelector("#taskCount");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const taskInput = document.querySelector("#taskInput");

document.querySelector("#headerDate").textContent = formatDate(new Date());
document.querySelector("#taskForm").addEventListener("submit", addTask);
document.querySelector("#clearCompleted").addEventListener("click", clearCompleted);
document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
    render();
  });
});

taskList.addEventListener("change", (event) => {
  if (!event.target.matches(".task-check")) return;
  const task = tasks.find((item) => item.id === Number(event.target.dataset.id));
  if (!task) return;
  task.completed = event.target.checked;
  saveTasks();
  render();
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-task");
  if (!button) return;
  tasks = tasks.filter((task) => task.id !== Number(button.dataset.id));
  saveTasks();
  render();
});

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : seedTasks;
  } catch {
    return seedTasks;
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now(), text, completed: false });
  taskInput.value = "";
  saveTasks();
  currentFilter = "all";
  document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  render();
  taskInput.focus();
}

function clearCompleted() {
  if (!tasks.some((task) => task.completed)) return;
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  render();
}

function render() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });
  taskList.innerHTML = visibleTasks.map((task, index) => `
    <article class="task-item ${task.completed ? "done" : ""}" style="animation-delay: ${index * 45}ms">
      <input class="task-check" type="checkbox" data-id="${task.id}" ${task.completed ? "checked" : ""} aria-label="${escapeHtml(task.text)} 완료">
      <span class="task-text">${escapeHtml(task.text)}</span>
      <button class="delete-task" type="button" data-id="${task.id}" title="할 일 삭제" aria-label="${escapeHtml(task.text)} 삭제">×</button>
    </article>
  `).join("");

  const completedCount = tasks.filter((task) => task.completed).length;
  const percent = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;
  taskCount.textContent = tasks.length;
  progressText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  emptyState.hidden = visibleTasks.length > 0;
  emptyTitle.textContent = tasks.length && !visibleTasks.length ? "이 필터에는 할 일이 없어요" : "아직 할 일이 없어요";
}

function formatDate(date) {
  return new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(date).toUpperCase();
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" }[character]));
}

render();
