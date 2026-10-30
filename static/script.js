fetch("/tasks")
    .then(response => response.json())
    .then(todayTasks => {
        const element = document.getElementById("task-list");
        for (const task of todayTasks) {
            let todayList = document.createElement("li");
            element.appendChild(todayList);
            todayList.textContent = task.text;
        }
    }
    )
    .catch(error => console.log(error));



