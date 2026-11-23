function loadTasks() {
    fetch("/tasks")
        .then(response => response.json())
        .then(todayTasks => {
            const taskList = document.getElementById("task-list");
            taskList.innerHTML = "";
            todayTasks.forEach((task, index) => {
                let taskItem = document.createElement("li");
                const checkbox = document.createElement("INPUT");
                checkbox.type = "checkbox";
                checkbox.checked = task.done;
                checkbox.addEventListener("click", () =>{
                    const taskNumber = index + 1;
                    fetch(`/tasks/${taskNumber}/done`, { method: "PATCH" })
                        .then(() => loadTasks())
                        .catch(error => console.log(error));
                }
                );
                taskList.appendChild(taskItem);
                taskItem.textContent = `${task.text}`
                taskItem.prepend(checkbox);
            });
        }
        )
        .catch(error => console.log(error));
};
loadTasks();
