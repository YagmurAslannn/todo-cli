function loadTasks() {
    fetch("/tasks")
        .then(response => response.json())
        .then(todayTasks => {
            const taskList = document.getElementById("task-list");
            taskList.innerHTML = "";
            todayTasks.forEach((task, index) => {
                const taskItem = document.createElement("li");
                const taskNumber = index + 1;
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.checked = task.done;
                checkbox.addEventListener("click", () => {
                    fetch(`/tasks/${taskNumber}/done`, { method: "PATCH" })
                        .then(() => loadTasks())
                        .catch(error => console.log(error));
                }
                );
                taskList.appendChild(taskItem);
                const deleteItem = document.createElement("button");

                deleteItem.addEventListener("click", () => {
                    fetch(`/tasks/${taskNumber}`, { method: "DELETE" })
                        .then(() => loadTasks())
                        .catch(error => console.log(error));
                }
                );

                deleteItem.textContent = "Delete";
                taskItem.textContent = task.text;
                taskItem.appendChild(deleteItem);
                taskItem.prepend(checkbox);
            });
        }
        )
        .catch(error => console.log(error));
};

function addTask(){
    const newTask = taskInput.value.trim();
    if (newTask === "") {
        return;
    }
    fetch("/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newTask })
    })
        .then(() => {
            taskInput.value = '';
            loadTasks();
        })
        .catch(error => console.log(error))
}

const taskInput = document.getElementById("new-task-input");
const addButton = document.getElementById("add-task-button");

addButton.addEventListener("click", () => {
    addTask();
});
taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    // Cancel the default action, if needed
    event.preventDefault();
    addTask();
  }
  
});

loadTasks();
