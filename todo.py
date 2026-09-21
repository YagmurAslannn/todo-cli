import json
from datetime import date

tasks = []
options = ['Add task', 'Remove task', 'List tasks', 'Mark as done', 'Quit']

today = date.today().isoformat()


try:
    with open("todo.json", "r") as f:
        history = json.load(f)
except FileNotFoundError:
    history = []

found = False

for entry in history:
    if entry["date"] == today:
        found = True
        tasks = entry["tasks"]
        print(tasks)

if not found:
    history.append({"date": today, "tasks": tasks})


def numbered_list(items):

    for index, item in enumerate(items, start = 1):
        if isinstance(item, str):
            print(f'{index}. {item}')
        elif isinstance(item, dict):
            if item['done'] == True:
                isDone = "[x]"
            else: 
                isDone = "[ ]"
            print(f'{index}. {item["text"]} {isDone}')

while True:
    print("\n" + "-" * 30)
    numbered_list(options)
    try:
        option_input = int(input("Choose an option: "))

        if option_input == 1:
            while True:
                user_input = input("Enter a task (or 'q' to quit): ")

                if user_input == 'q':
                    break

                tasks.append({"text": user_input, "done": False})

        elif option_input == 2:
            removing = int(input("Enter task number to remove: ")) -1
            del tasks[removing]

        elif option_input == 3:
            print('Your tasks are:')
            numbered_list(tasks)

        elif option_input == 4:
            done_input = int(input("Enter task number to mark as done: ")) -1
            tasks[done_input]["done"] = True

        elif option_input == 5:
            break

        else:
            print("Please choose a valid option!")

    except ValueError:
        print("Oops!  That was no valid number.  Try again...")
    except IndexError:
        print("Oops!  That was no valid index.  Try again...")


with open("todo.json", "w", encoding="utf-8") as file:
    json.dump(history, file, indent=2)
