let todos = [];
let currentFilter = 'all'; // Tambahkan variabel untuk menyimpan filter aktif

function addTodo() {
    const todoInput = document.getElementById('todoInput');
    const dateInput = document.getElementById('dateInput');
    
    const task = todoInput.value.trim();
    const date = dateInput.value;
    
    if (!task) {
        alert('Please enter a task!');
        return;
    }
    
    if (!date) {
        alert('Please select a date!');
        return;
    }
    
    const todo = {
        id: Date.now(),
        task: task,
        date: date,
        completed: false
    };
    
    todos.push(todo);
    todoInput.value = '';
    dateInput.value = '';
    
    renderTodos();
}

function renderTodos() {
    const todosList = document.getElementById('todosList');
    
    // Filter todos berdasarkan status
    let filteredTodos = todos;
    if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    } else if (currentFilter === 'pending') {
        filteredTodos = todos.filter(todo => !todo.completed);
    }
    
    if (filteredTodos.length === 0) {
        let message = 'No tasks yet. Add one to get started!';
        if (currentFilter === 'completed') {
            message = 'No completed tasks yet!';
        } else if (currentFilter === 'pending') {
            message = 'No pending tasks!';
        }
        todosList.innerHTML = `<div class="empty-state">${message}</div>`;
        return;
    }
    
    todosList.innerHTML = filteredTodos.map(todo => `
        <div class="todo-item">
            <div class="todo-task ${todo.completed ? 'completed' : ''}">${todo.task}</div>
            <div class="todo-date">${formatDate(todo.date)}</div>
            <div class="todo-status ${todo.completed ? 'status-completed' : 'status-pending'}">
                ${todo.completed ? '✓ Completed' : '⏳ Pending'}
            </div>
            <div class="todo-actions">
                <button class="action-btn complete-btn" onclick="toggleComplete(${todo.id})">
                    ${todo.completed ? '↩️ Undo' : '✓ Done'}
                </button>
                <button class="action-btn delete-btn" onclick="deleteTodo(${todo.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function toggleComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

function deleteAll() {
    if (todos.length === 0) {
        alert('No tasks to delete!');
        return;
    }
    
    if (confirm('Are you sure you want to delete all tasks?')) {
        todos = [];
        renderTodos();
    }
}

function filterTodos() {
    // Cycle through filters: all -> pending -> completed -> all
    if (currentFilter === 'all') {
        currentFilter = 'pending';
    } else if (currentFilter === 'pending') {
        currentFilter = 'completed';
    } else {
        currentFilter = 'all';
    }
    
    // Update button text
    const filterBtn = document.querySelector('.filter-btn');
    if (currentFilter === 'all') {
        filterBtn.innerHTML = '📋 ALL';
    } else if (currentFilter === 'pending') {
        filterBtn.innerHTML = '⏳ PENDING';
    } else {
        filterBtn.innerHTML = '✓ COMPLETED';
    }
    
    renderTodos();
}

document.getElementById('todoInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

document.getElementById('dateInput').valueAsDate = new Date();