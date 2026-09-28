from flask import Flask, jsonify, request
from todo import add_task
import json
from datetime import date

app = Flask(__name__)

@app.route('/returnjson', methods=['GET', 'POST'])
def return_json():
    if request.method == 'GET':
        try:
            with open('todo.json', 'r') as f:
                history = json.load(f)
        except FileNotFoundError: 
            history = []

        return jsonify(history)
    
    
    if request.method == 'POST':
        new_task = request.json
        today = date.today().isoformat()

        try:
            with open("todo.json", "r") as f:
                history = json.load(f)
        except FileNotFoundError:
            history = []

        tasks = []
        found = False

        for entry in history:
            if entry["date"] == today:
                found = True
                tasks = entry["tasks"]
                add_task(tasks, new_task['text'])

        if not found:
            add_task(tasks, new_task['text'])
            history.append({"date": today, "tasks": tasks})
            

        
        with open("todo.json", "w", encoding="utf-8") as file:
            json.dump(history, file, indent=2)

        return jsonify({"status": "new task added "})
        

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=8000)