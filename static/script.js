function loadTasks() {
    fetch("/tasks")
        .then(response => response.json())
        .then(todayTasks => {
            const taskList = document.getElementById("task-list");
            taskList.innerHTML = "";
            todayTasks.forEach((task, index) => {
                let taskItem = document.createElement("li");
                const doneButton = document.createElement("button");
                doneButton.addEventListener("click", () =>{
                    const taskNumber = index + 1;
                    fetch(`/tasks/${taskNumber}/done`, { method: "PATCH" })
                        .then(() => loadTasks())
                        .catch(error => console.log(error));
                }
                );
                doneButton.textContent = "Done"
                let isDone;
                taskList.appendChild(taskItem);
                if (task.done === true) {
                    isDone = "[x]";
                }
                else {
                    isDone = "[ ]";
                }

                taskItem.textContent = `${task.text} ${isDone}`
                taskItem.appendChild(doneButton);
            });
        }
        )
        .catch(error => console.log(error));
};
loadTasks();
