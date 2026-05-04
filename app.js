const todoForm = document.querySelector("form");
const todoInput = document.getElementById("todo-input");
const todoListUL = document.getElementById("todo-list");

let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener("submit", function(e){
    e.preventDefault();
    addTodo();
});

function addTodo(){
    const todoText = todoInput.value.trim();

    if(todoText.length > 0){
        const todoObject = {
            text: todoText,
            completed: false
        };

        allTodos.push(todoObject);
        saveTodos();
        updateTodoList();
        todoInput.value = "";
    }
}

function updateTodoList(){
    todoListUL.innerHTML = "";

    allTodos.forEach((todo, index)=>{
        const item = createTodoItem(todo, index);
        todoListUL.appendChild(item);
    });
}

function createTodoItem(todo, index){
    const todoID = "todo-" + index;

    const li = document.createElement("li");
    li.className = "todo";

    li.innerHTML = `
        <input type="checkbox" id="${todoID}">

        <label class="custom-checkbox" for="${todoID}">
            <svg viewBox="0 0 24 24">
                <path d="M20 6L9 17l-5-5"/>
            </svg>
        </label>

        <label for="${todoID}" class="todo-text">
            ${todo.text}
        </label>

        <button class="delete-button">
            <svg viewBox="0 0 32 32" width="20" height="20">
                <path fill="currentColor" d="M14 12.5a.5.5 0 0 0-1 0v11a.5.5 0 0 0 1 0zm4.5-.5a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5m2-5.5V7h8a.5.5 0 0 1 0 1h-2.543l-1.628 17.907A4.5 4.5 0 0 1 19.847 30h-7.694a4.5 4.5 0 0 1-4.482-4.093L6.043 8H3.5a.5.5 0 0 1 0-1h8v-.5a4.5 4.5 0 1 1 9 0m-8 0V7h7v-.5a3.5 3.5 0 1 0-7 0M7.048 8l1.62 17.817A3.5 3.5 0 0 0 12.152 29h7.694a3.5 3.5 0 0 0 3.486-3.183L24.953 8z"/>
            </svg>
        </button>
    `;

    const deleteBtn = li.querySelector(".delete-button");
    deleteBtn.addEventListener("click", ()=>{
        deleteTodoItem(index);
    });

    const checkbox = li.querySelector("input");
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", ()=>{
        allTodos[index].completed = checkbox.checked;
        saveTodos();
    });

    return li;
}

function deleteTodoItem(index){
    allTodos = allTodos.filter((_, i)=> i !== index);
    saveTodos();
    updateTodoList();
}

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(allTodos));
}

function getTodos(){
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}