// ========== STATE ==========
let todos = [];
let filter = "all";

// ========== DOM ELEMENTS ==========
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearBtn = document.getElementById("clearBtn");
const emptyState = document.getElementById("emptyState");

// ========== INITIALIZATION ==========
function init() {
    loadTodos();
    renderTodos();
    attachEventListeners();
}

// ========== EVENT LISTENERS ==========
function attachEventListeners() {
    addBtn.addEventListener("click", handleAddTodo);
    todoInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleAddTodo();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterBtns.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            filter = e.target.dataset.filter;
            renderTodos();
        });
    });

    clearBtn.addEventListener("click", handleClearCompleted);
}

// ========== HANDLERS ==========
function handleAddTodo() {
    const text = todoInput.value.trim();
    
    if (!text) {
        alert("Please enter a task!");
        return;
    }

    if (text.length > 100) {
        alert("Task is too long! (max 100 characters)");
        return;
    }

    addTodo(text);
    todoInput.value = "";
    todoInput.focus();
}

function handleDeleteTodo(id) {
    if (confirm("Delete this task?")) {
        deleteTodo(id);
    }
}

function handleToggleTodo(id) {
    toggleTodo(id);
}

function handleClearCompleted() {
    const completedCount = todos.filter(t => t.completed).length;
    
    if (completedCount === 0) {
        alert("No completed tasks to clear!");
        return;
    }

    if (confirm(`Clear ${completedCount} completed task(s)?`)) {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    }
}

// ========== CRUD OPERATIONS ==========
function addTodo(text) {
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(todo);
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

// ========== RENDERING ==========
function renderTodos() {
    todoList.innerHTML = "";
    
    const filteredTodos = getFilteredTodos();
    
    if (filteredTodos.length === 0) {
        emptyState.classList.add("show");
        return;
    }
    
    emptyState.classList.remove("show");

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? "completed" : ""}`;
        
        li.innerHTML = `
            <input 
                type="checkbox" 
                class="checkbox" 
                ${todo.completed ? "checked" : ""}
                onchange="handleToggleTodo(${todo.id})"
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="delete-btn" onclick="handleDeleteTodo(${todo.id})">Delete</button>
            </div>
        `;
        
        todoList.appendChild(li);
    });
}

function getFilteredTodos() {
    switch(filter) {
        case "completed":
            return todos.filter(todo => todo.completed);
        case "pending":
            return todos.filter(todo => !todo.completed);
        default:
            return todos;
    }
}

// ========== STORAGE ==========
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    const data = localStorage.getItem("todos");
    todos = data ? JSON.parse(data) : [];
}

// ========== UTILITIES ==========
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// ========== START APP ==========
init();
