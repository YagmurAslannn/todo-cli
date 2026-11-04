function loadTasks() {
    fetch("/tasks")
        .then(response => response.json())
        .then(todayTasks => {
            const taskList = document.getElementById("task-list");
            todayTasks.forEach((task, index) => {
                let taskItem = document.createElement("li");
                const doneButton = document.createElement("button");
                doneButton.addEventListener("click", () =>
                    console.log(index+1)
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