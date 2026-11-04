function loadTasks(){
    fetch("/tasks")
    .then(response => response.json())
    .then(todayTasks => {
        const element = document.getElementById("task-list");
        for (const task of todayTasks) {
            let todayList = document.createElement("li");
            element.appendChild(todayList);
            let isDone;
            if (task.done === true) {
                isDone = "[x]";
            }
            else {
                isDone = "[ ]";
            }

            todayList.textContent = `${task.text} ${isDone}`
        }
    }
    )
    .catch(error => console.log(error));
};
loadTasks();




