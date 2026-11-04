function loadTasks(){
    fetch("/tasks")
    .then(response => response.json())
    .then(todayTasks => {
        const taskList = document.getElementById("task-list");
        for (const task of todayTasks) {
            let taskItem = document.createElement("li");
            const doneButton = document.createElement("button");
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
        }
    }
    )
    .catch(error => console.log(error));
};
loadTasks();




