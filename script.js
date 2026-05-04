// Get references to the HTML elements
const todoForm = document.getElementById('todoForm'); // The form element for adding new tasks
const todoInput = document.getElementById('todoInput'); // The input field for typing tasks
const todoList = document.getElementById('todoList'); // The unordered list to display todo items
const totalTasks = document.getElementById('totalTasks'); // Element to display total number of tasks
const completedTasks = document.getElementById('completedTasks'); // Element to display number of completed tasks

// Array to store the todo items
let todos = [];

// Event listener for form submission (adding a new task)
todoForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent the form from reloading the page
    const text = todoInput.value.trim(); // Get the trimmed input value
    
    // If the input is not empty, create a new todo object and add it to the list
    if (text) {
        const todo = {
            id: Date.now(), // Use the current timestamp as a unique ID
            text: text, // The text of the todo item
            completed: false // Default the task to not completed
        };
        
        todos.push(todo); // Add the new todo to the todos array
        renderTodo(todo); // Render the new todo in the UI
        updateStats(); // Update the task statistics (total/completed)
        todoInput.value = ''; // Clear the input field
    }
});

// Function to render a todo item in the list
function renderTodo(todo) {
    const li = document.createElement('li'); // Create a list item for the todo
    li.className = 'todo-item'; // Assign a class to the list item
    li.dataset.id = todo.id; // Store the todo ID in a data attribute for easy reference
    
    const checkbox = document.createElement('input'); // Create a checkbox to mark the todo as completed
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed; // Set the checkbox state based on the todo's completion status
    
    const span = document.createElement('span'); // Create a span element for the todo text
    span.textContent = todo.text; // Set the text content of the span
    if (todo.completed) span.classList.add('completed'); // Add 'completed' class if the todo is marked as completed
    
    const deleteBtn = document.createElement('button'); // Create a button to delete the todo
    deleteBtn.textContent = '×'; // Set the button text to '×'
    
    // Append the checkbox, text span, and delete button to the list item
    li.append(checkbox, span, deleteBtn);
    todoList.appendChild(li); // Append the list item to the todo list
    
    // Event listener for checkbox change to toggle completion status
    checkbox.addEventListener('change', function() {
        todo.completed = checkbox.checked; // Update the completion status
        span.classList.toggle('completed'); // Toggle the 'completed' class on the span
        updateStats(); // Update task statistics
    });
    
    // Event listener for delete button to remove the todo from the list
    deleteBtn.addEventListener('click', function() {
        // Remove the todo from the array by filtering out the deleted todo
        todos = todos.filter(t => t.id !== todo.id);
        li.remove(); // Remove the list item from the DOM
        updateStats(); // Update task statistics
    });
}

// Function to update the task statistics (total and completed tasks)
function updateStats() {
    const completed = todos.filter(todo => todo.completed).length; // Count completed tasks
    totalTasks.textContent = `Total: ${todos.length}`; // Update the total task count
    completedTasks.textContent = `Completed: ${completed}`; // Update the completed task count
}
