let todos = [];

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
    
    if (todos.length === 0) {
        todosList.innerHTML = '<div class="empty-state">No tasks yet. Add one to get started!</div>';
        return;
    }
    
    todosList.innerHTML = todos.map(todo => `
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

function filterTodos(filter) {
    alert('Filter feature: You can extend this to filter by All/Completed/Pending');
}

document.getElementById('todoInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

document.getElementById('dateInput').valueAsDate = new Date();