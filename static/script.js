fetch("/tasks")
    .then(response => response.json())
    .then(history => console.log(history))
    .catch(error => console.log(error));

