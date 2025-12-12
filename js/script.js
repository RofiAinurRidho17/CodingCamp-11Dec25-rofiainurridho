let todo = [];

function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    if (todoInput.value === "" || todoDate.value === "") {
        alert("Mohon untuk mengisi todo dan tanggal terlebih dahulu!");
    } else {
        const todoObj = {
            task: todoInput.value,
            date: todoDate.value
        }

        todo.push(todoObj);
        renderTodo();

        todoInput.value = "";
        todoDate.value = "";
    }
}

function clearTodo() {
    if (confirm("Apakah yakin ingin menghapus semuanya?")) {
        todo = [];
        renderTodo();
    }
}

function renderTodo() {
    const todoList = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter');
    const selectedFilter = filterSelect.value;
    
    todoList.innerHTML = '';

    const filteredTodos = todo.filter(item => {
        const itemDate = new Date(item.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        itemDate.setHours(0, 0, 0, 0);
        
        if (selectedFilter === "todo-item today") {
            return itemDate.getTime() === today.getTime();
        } else if (selectedFilter === "todo-item upcoming") {
            return itemDate > today;
        } else if (selectedFilter === "todo-item past") {
            return itemDate < today;
        } else {
            return true;
        }
    });

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li class="text-gray-500 text-center py-4">Tidak ada todo ditemukan</li>';
        return;
    }

    filteredTodos.forEach((todoItem, index) => {
        const li = document.createElement('li');
        li.className = selectedFilter.replace('todo-item ', '');
        
        const itemDate = new Date(todoItem.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        itemDate.setHours(0, 0, 0, 0);
        
        let dateClass = '';
        if (itemDate.getTime() === today.getTime()) {
            dateClass = 'text-green-600';
        } else if (itemDate < today) {
            dateClass = 'text-red-600';
        } else {
            dateClass = 'text-blue-600';
        }
        
        li.innerHTML = `
            <div class="flex justify-between items-center p-3 border-b">
                <div>
                    <p class="text-lg">${todoItem.task}</p>
                    <p class="text-sm ${dateClass}">${formatDate(todoItem.date)}</p>
                </div>
                <button onclick="deleteTodo(${index})" class="text-red-500 hover:text-red-700">
                    Hapus
                </button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

function filterTodo() {
    renderTodo();
}

function formatDate(dateString) {
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function deleteTodo(index) {
    if (confirm("Apakah yakin ingin menghapus todo ini?")) {
        todo.splice(index, 1);
        renderTodo();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const filterSelect = document.getElementById('filter');
    filterSelect.addEventListener('change', filterTodo);
});