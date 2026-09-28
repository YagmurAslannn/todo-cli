from flask import Flask, jsonify, request
from todo import add_task, load_history, save_history, get_today_tasks
from datetime import date

app = Flask(__name__)

@app.route('/returnjson', methods=['GET', 'POST'])
def return_json():
    if request.method == 'GET':
        
        history = load_history()

        return jsonify(history)
    
    
    if request.method == 'POST':
        new_task = request.json
        today = date.today().isoformat()

        history = load_history()

        tasks = get_today_tasks(today, history)
        add_task(tasks, new_task['text'])

        save_history(history)

        return jsonify({"status": "new task added "})
        

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=8000)