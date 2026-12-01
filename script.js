
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Add a new task
addButton.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    // Add elements to the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add task to the webpage
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

});

// Mark task as completed
taskList.addEventListener("change", function (event) {

    if (event.target.type === "checkbox") {

       const li = event.target.parentElement;

        li.classList.toggle("task-done");

    }

});

// Delete a task
taskList.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-button")) {

        const li = event.target.parentElement;

        li.remove();

    }

});
