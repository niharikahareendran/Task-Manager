
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Retrieve saved tasks
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        if (task.completed) {
            li.classList.add("task-done");
        }

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        li.dataset.index = index;

        taskList.appendChild(li);
    });
}

// Add task
addButton.addEventListener("click", function() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
});

// Complete task
taskList.addEventListener("change", function(event) {

    if (event.target.type === "checkbox") {

        const index = Number(event.target.parentElement.dataset.index);

        tasks[index].completed = event.target.checked;

        saveTasks();
        displayTasks();
    }
});

// Delete task
taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-button")) {

        const index = Number(event.target.parentElement.dataset.index);

        tasks.splice(index, 1);

        saveTasks();
        displayTasks();
    }
});

// Show saved tasks when page opens
displayTasks();
