// Select DOM elements at the top
const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector('#add-btn');
const taskList = document.querySelector('#task-list');

// Named function to add a new task
function addTask() {
  // get input value and trim whitespace
  const taskText = taskInput.value.trim();

  // Basic validation to check if empty
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create the list item element
  const li = document.createElement("li");
  li.className = 'task-item';

  // Create span for the task text
  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = taskText;

  // Toggle completed class when text is clicked
  span.addEventListener('click', function() {
    span.classList.toggle('completed');
  });

  // Create the delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn-delete';
  deleteBtn.textContent = 'Delete';

  // Remove the list item when delete is clicked
  deleteBtn.addEventListener('click', function() {
    li.remove();
  });

  // Append text and delete button to the li
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Append the list item to the main list
  taskList.appendChild(li);

  // clear input after adding
  taskInput.value = "";
  taskInput.focus();
}

// Add click event listener to the Add button
addBtn.addEventListener('click', addTask);

// Trigger adding task when pressing Enter key
taskInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});
