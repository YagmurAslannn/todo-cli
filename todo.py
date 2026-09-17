tasks = []
while True:
    user_input = input("Enter a task (or 'q' to quit): ")

    if user_input == 'q':
        break

    tasks.append(user_input)

def giving_tasks():

    print('Your tasks are:')
    for index, task in enumerate(tasks, start = 1):
        print(f'{index}. {task}')

giving_tasks()   

removing = int(input("Enter task number to remove: ")) -1
del tasks[removing]
giving_tasks()   