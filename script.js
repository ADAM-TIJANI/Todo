class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
        this.currentFilter = 'all';
        
        this.initializeElements();
        this.bindEvents();
        this.render();
        this.updateItemsLeft();
    }
    
    initializeElements() {
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.itemsLeft = document.getElementById('itemsLeft');
        this.clearCompleted = document.getElementById('clearCompleted');
        this.themeToggle = document.getElementById('themeToggle');
        this.filterButtons = document.querySelectorAll('.filter-btn');
    }
    
    bindEvents() {
        // Add todo events
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
        
        // Filter events
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
        
        // Clear completed events
        this.clearCompleted.addEventListener('click', () => this.clearCompletedTodos());
        
        // Theme toggle events
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Load theme preference
        this.loadThemePreference();
    }
    
    addTodo() {
        const text = this.todoInput.value.trim();
        if (text) {
            const newTodo = {
                id: Date.now(),
                text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            this.todos.push(newTodo);
            this.saveToLocalStorage();
            this.render();
            this.updateItemsLeft();
            this.todoInput.value = '';
            this.todoInput.focus();
        }
    }
    
    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveToLocalStorage();
        this.render();
        this.updateItemsLeft();
    }
    
    toggleTodoStatus(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveToLocalStorage();
        this.render();
        this.updateItemsLeft();
    }
    
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        this.filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.render();
    }
    
    clearCompletedTodos() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveToLocalStorage();
        this.render();
        this.updateItemsLeft();
    }
    
    updateItemsLeft() {
        const activeCount = this.todos.filter(todo => !todo.completed).length;
        this.itemsLeft.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`;
    }
    
    render() {
        // Clear the list
        this.todoList.innerHTML = '';
        
        // Get filtered todos
        let filteredTodos = this.todos;
        if (this.currentFilter === 'active') {
            filteredTodos = this.todos.filter(todo => !todo.completed);
        } else if (this.currentFilter === 'completed') {
            filteredTodos = this.todos.filter(todo => todo.completed);
        }
        
        // Render todos
        if (filteredTodos.length === 0) {
            const emptyMessage = document.createElement('li');
            emptyMessage.className = 'empty-message';
            emptyMessage.textContent = this.currentFilter === 'all' ? 
                'No todos yet. Add one above!' : 
                `No ${this.currentFilter} todos.`;
            emptyMessage.style.textAlign = 'center';
            emptyMessage.style.padding = '20px';
            emptyMessage.style.color = '#a0aec0';
            this.todoList.appendChild(emptyMessage);
        } else {
            filteredTodos.forEach(todo => {
                const li = document.createElement('li');
                li.className = 'todo-item';
                
                li.innerHTML = `
                    <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" data-id="${todo.id}"></div>
                    <span class="todo-text ${todo.completed ? 'completed' : ''}">${todo.text}</span>
                    <button class="delete-btn" data-id="${todo.id}">×</button>
                `;
                
                // Add event listeners to the new elements
                const checkbox = li.querySelector('.todo-checkbox');
                const deleteBtn = li.querySelector('.delete-btn');
                
                checkbox.addEventListener('click', () => {
                    this.toggleTodoStatus(todo.id);
                });
                
                deleteBtn.addEventListener('click', () => {
                    this.deleteTodo(todo.id);
                });
                
                this.todoList.appendChild(li);
            });
        }
    }
    
    saveToLocalStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
    
    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        
        // Toggle icons
        const sunIcon = this.themeToggle.querySelector('.sun-icon');
        const moonIcon = this.themeToggle.querySelector('.moon-icon');
        
        if (isDarkMode) {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    }
    
    loadThemePreference() {
        const savedDarkMode = localStorage.getItem('darkMode');
        if (savedDarkMode === 'true') {
            document.body.classList.add('dark-mode');
            
            const sunIcon = this.themeToggle.querySelector('.sun-icon');
            const moonIcon = this.themeToggle.querySelector('.moon-icon');
            
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});