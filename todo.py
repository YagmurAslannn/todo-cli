import json
from datetime import date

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

def load_history():
    try:
        with open("todo.json", "r") as f:
            history = json.load(f)
    except FileNotFoundError:
        history = []

    return history

def save_history(history):
    with open("todo.json", "w", encoding="utf-8") as file:
        json.dump(history, file, indent=2)

def get_today_tasks(today, history):
    
    tasks = []

    found = False

    for entry in history:
        if entry["date"] == today:
            found = True
            tasks = entry["tasks"]


    if not found:
        history.append({"date": today, "tasks": tasks})

    return tasks

def add_task(tasks, new_task_text):
    tasks.append({"text": new_task_text, "done": False})
    return tasks

def delete_task(tasks, task_number):
    if task_number > 0: 
        del tasks[task_number - 1]         
    else:
        raise IndexError("Invalid task number")

    return tasks

def mark_done(tasks, task_number):
    if task_number > 0: 
        tasks[task_number - 1]["done"] = True        
    else:
        raise IndexError("Invalid task number")
    
    return tasks

def get_dates(history):
    dates = []
    for entry in history:
        dates.append(entry['date'])

    return dates

def get_tasks_by_date(history, date):
    for entry in history:
        if entry['date'] == date:
            tasks = entry["tasks"]
            return tasks
    raise ValueError("Invalid value")

if __name__ == '__main__':
    
    options = ['Add task', 'Remove task', 'List tasks', 'Mark as done', 'View past days', 'Quit']
    today = date.today().isoformat()

    history = load_history()
    tasks = get_today_tasks(today, history)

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

                    add_task(tasks, user_input)

            elif option_input == 2:
                removing = int(input("Enter task number to remove: ")) 
                delete_task(tasks, removing)

            elif option_input == 3:
                print('Your tasks are:')
                numbered_list(tasks)

            elif option_input == 4:
                done_input = int(input("Enter task number to mark as done: "))
                mark_done(tasks, done_input)

            elif option_input == 5:

                dates = get_dates(history)
                numbered_list(dates)

                choose_date = int(input("Enter a number to see the tasks: ")) 
                if choose_date > 0:
                    selected_date = dates[choose_date - 1]
                else:
                    raise IndexError("Invalid date number") 
    
                tasks = get_tasks_by_date(history, selected_date)
                numbered_list(tasks)

                
            elif option_input == 6:
                break

            else:
                print("Please choose a valid option!")

        except ValueError:
            print("Oops!  That was no valid number.  Try again...")
        except IndexError:
            print("Oops!  That was no valid index.  Try again...")


    save_history(history)