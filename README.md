# ToDO

A small to-do app for planning your day. Add today's tasks, tick them off when you're done, and look back at previous days in the history. Wrote a task wrong? No worries, you can delete it.

It has two interfaces that share the same Python logic: a web page and a terminal app.

## About this project
I built this project to learn full-stack development step by step: first a Python terminal app, then a Flask REST API, then a JavaScript frontend on top of it. I wrote the code myself, debugging and refactoring along the way.

I now use it as a practice project for software testing: writing test cases, reporting bugs and testing the API, while studying for the ISTQB Foundation Level.

## Testing
Test cases are in progress. Bugs I have already found and fixed:
- Entering `0` as a task number silently deleted the last task (Python reads index `-1` as the last item). Fixed with input validation.
- Pressing Enter sent the same request twice, causing lost tasks and a `500` error (a race condition on the JSON file). Fixed by sending one request per action.
- Tasks with only spaces could be added. Fixed by trimming input before validation.

## Features
- Add tasks (with the button or the Enter key; empty tasks are ignored)
- Mark tasks as done or undone with a checkbox
- Delete tasks
- To do and Done shown in two columns
- History:
  - Browse all previous dates
  - See the tasks of any date
  - Mark tasks as done/undone or delete them on past dates
- Tasks are saved automatically and grouped by date

## Tech stack
- **Backend:** Python, Flask (REST API)
- **Frontend:** HTML, CSS, JavaScript (Fetch API)
- **Storage:** JSON file (`todo.json`)

## How to run
1. Install Python 3 and Flask: pip install flask
2. Start the server: python3 server.py
3. Open http://127.0.0.1:8000 in your browser.

To use the terminal version instead:
python3 todo.py 

## API
| Method | Route | What it does |
|---|---|---|
| GET | `/` | Serves the web page |
| GET | `/tasks` | Returns today's tasks |
| POST | `/tasks` | Adds a task to today (body: `{"text": "..."}`) |
| PATCH | `/tasks/<task_number>/done` | Toggles a task as done/undone |
| DELETE | `/tasks/<task_number>` | Deletes a task from today |
| GET | `/history` | Returns all saved dates |
| GET | `/history/<date>` | Returns the tasks of a date |
| PATCH | `/history/<date>/tasks/<task_number>/done` | Toggles a task on a past date |
| DELETE | `/history/<date>/tasks/<task_number>` | Deletes a task from a past date |

Invalid task numbers return `400`, unknown dates return `404`.

## What I learned
- Designing a REST API with GET, POST, PATCH and DELETE, and returning the right status codes
- Building my first Flask server
- Splitting logic into reusable Python functions, so the terminal app and the server share the same code
- Connecting a JavaScript frontend to a Python backend with `fetch`
- Building the page dynamically with JavaScript and refactoring repeated code into one function
- Debugging with the browser console, the Network tab and server tracebacks
- Finding a real race condition: two requests writing the same JSON file at the same time

## Next steps
- Replace the JSON file with an SQLite database
- Add a calendar view to plan tasks for any date (and keep the history easier to browse)
- Possibly rebuild the frontend in React