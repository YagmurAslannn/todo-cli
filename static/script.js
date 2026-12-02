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
};

const taskInput = document.getElementById("new-task-input");
const addButton = document.getElementById("add-task-button");

addButton.addEventListener("click", () => {
    addTask();
});

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});



const historyButton = document.getElementById("history-button");
const historySection = document.getElementById("history-section");
const historyDates = document.getElementById("history-dates");
const dateList = document.getElementById("history-tasks");


historyButton.addEventListener("click", () => {
    historySection.hidden = !historySection.hidden;
    dateList.innerHTML = "";
});

function loadHistoryTasks(date){ 
    fetch(`/history/${date}`)
        .then(response => response.json())
        .then(historyTasks => {
            dateList.innerHTML = "";
            historyTasks.forEach((task, index) => {
                const taskItem = document.createElement("li");
                const taskNumber = index + 1;
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.checked = task.done;
                checkbox.addEventListener("click", () => {
                    fetch(`/history/${date}/tasks/${taskNumber}/done`, { method: "PATCH" })
                        .then(() => loadHistoryTasks(date))
                        .catch(error => console.log(error));
                }
                );
                dateList.appendChild(taskItem);

                const deleteItem = document.createElement("button");

                deleteItem.addEventListener("click", () => {
                    fetch(`/history/${date}/tasks/${taskNumber}`, { method: "DELETE" })
                        .then(() => loadHistoryTasks(date))
                        .catch(error => console.log(error));
                }
                );

                deleteItem.textContent = "Delete";
                taskItem.textContent = task.text;
                taskItem.appendChild(deleteItem);
                taskItem.prepend(checkbox);
        });
        })
        .catch(error => console.log(error));
};

function loadDates(){
    fetch("/history")
        .then(response => response.json())
        .then(dates => {
            historyDates.innerHTML = "";
            dates.forEach(date => {
                const dateButton = document.createElement("button");
                dateButton.textContent = date;
                dateButton.addEventListener("click", () => {
                    loadHistoryTasks(date);
                })
                historyDates.appendChild(dateButton);
                
            });   
        })
        .catch(error => console.log(error));
};

loadTasks();
loadDates();
