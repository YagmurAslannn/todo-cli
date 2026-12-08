function renderTasks(tasks, toDoList, doneList, urlStart, reload) {
    toDoList.innerHTML = "";
    doneList.innerHTML = "";
    tasks.forEach((task, index) => {
        const taskItem = document.createElement("li");
        const taskNumber = index + 1;
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("click", () => {
            fetch(`${urlStart}/${taskNumber}/done`, { method: "PATCH" })
                .then(reload)
                .catch(error => console.log(error));
        }
        );
        if(task.done == true){
            doneList.appendChild(taskItem);
            taskItem.classList.add("done");
        }
        else{
            toDoList.appendChild(taskItem);
        }

        const taskText = document.createElement("span");
        taskItem.appendChild(taskText);

        const deleteItem = document.createElement("button");

        deleteItem.addEventListener("click", () => {
            fetch(`${urlStart}/${taskNumber}`, { method: "DELETE" })
                .then(reload)
                .catch(error => console.log(error));
        }
        );

        deleteItem.textContent = "Delete";

        taskText.textContent = task.text;
        taskItem.appendChild(deleteItem);
        taskItem.prepend(checkbox);
    });
}


function loadTasks() {
    fetch("/tasks")
        .then(response => response.json())
        .then(todayTasks => {
            const todoList = document.getElementById("todo-list");
            const doneList = document.getElementById("done-list"); 
            renderTasks(todayTasks, todoList, doneList, "/tasks", loadTasks)
            loadDates();
        }
        )
        .catch(error => console.log(error));
};

function addTask() {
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
const historyTaskList = document.getElementById("history-tasks");


historyButton.addEventListener("click", () => {
    historySection.hidden = !historySection.hidden;
    historyTaskList.innerHTML = "";
});

function loadHistoryTasks(date) {
    fetch(`/history/${date}`)
        .then(response => response.json())
        .then(historyTasks => {
            renderTasks(historyTasks, historyTaskList, historyTaskList, `/history/${date}/tasks`, () => loadHistoryTasks(date))
        })
        .catch(error => console.log(error));
}

function loadDates() {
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
