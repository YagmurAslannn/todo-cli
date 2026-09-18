import json
from datetime import date

tasks = []
options = ['Add task', 'Remove task', 'List tasks', 'Quit']

def numbered_list(items):

    for index, item in enumerate(items, start = 1):
        print(f'{index}. {item}')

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

                tasks.append(user_input)

        elif option_input == 2:
            removing = int(input("Enter task number to remove: ")) -1
            del tasks[removing]

        elif option_input == 3:
            print('Your tasks are:')
            numbered_list(tasks)

        elif option_input == 4:
            break

        else:
            print("Please choose a valid option!")

    except ValueError:
        print("Oops!  That was no valid number.  Try again...")
    except IndexError:
        print("Oops!  That was no valid index.  Try again...")

today = date.today().isoformat()

with open("todo.json", "w", encoding="utf-8") as file:
    json.dump(numbered_list(tasks), file, indent=2)






    





 

  