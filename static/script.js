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
                checkbox.addEventListener("click", () =>{
                    fetch(`/tasks/${taskNumber}/done`, { method: "PATCH" })
                        .then(() => loadTasks())
                        .catch(error => console.log(error));
                }
                );
                taskList.appendChild(taskItem);
                const deleteItem = document.createElement("button");

                deleteItem.addEventListener("click", () =>{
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
loadTasks();
