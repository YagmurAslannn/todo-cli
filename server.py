from flask import Flask, jsonify, request, render_template
from todo import add_task, load_history, save_history, get_today_tasks, delete_task, toggle_done, get_dates, get_tasks_by_date
from datetime import date

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route('/tasks', methods=['GET', 'POST'])
def today_tasks():
    if request.method == 'GET':

        today = date.today().isoformat()
        history = load_history()
        tasks = get_today_tasks(today, history)

        return jsonify(tasks)
    
    
    if request.method == 'POST':
        new_task = request.json
        today = date.today().isoformat()

        history = load_history()

        tasks = get_today_tasks(today, history)
        type_text = new_task.get("text", "")
        if not isinstance(type_text, str):
            return jsonify({"error": "Invalid text"}), 400
        text = type_text.strip()
        if text == "":
            return jsonify({"error": "Invalid text"}), 400
        
        
        add_task(tasks, text)

        save_history(history)

        return jsonify({"status": "new task added "})

@app.route('/tasks/<int:task_number>', methods=['DELETE'])
def remove(task_number):

    today = date.today().isoformat()
    history = load_history()
    tasks = get_today_tasks(today, history)

    try: 
        delete_task(tasks, task_number)
    except IndexError:
        return jsonify({"error": "Invalid task number"}), 400

    save_history(history)
        
    return jsonify({"status": "task deleted"})

@app.route('/tasks/<int:task_number>/done', methods=['PATCH'])
def task_toggled(task_number):

    today = date.today().isoformat()
    history = load_history()
    tasks = get_today_tasks(today, history)

    try: 
        toggle_done(tasks, task_number)
    except IndexError:
        return jsonify({"error": "Invalid task number"}), 400

    save_history(history)
        
    return jsonify({"status": "task done"})

@app.route('/history', methods=['GET'])
def get_history():

    history = load_history()
    
    dates = get_dates(history)

    return jsonify(dates)

@app.route('/history/<date>', methods=['GET'])
def get_date_tasks(date):

    history = load_history()

    try: 
        tasks = get_tasks_by_date(history, date)
    except ValueError:
        return jsonify({"error": "Invalid date"}), 404
    

    return jsonify(tasks)

@app.route('/history/<date>/tasks/<int:task_number>/done', methods=['PATCH'])
def history_task_toggled(date, task_number):

    history = load_history() 

    try: 
        tasks = get_tasks_by_date(history, date)
        toggle_done(tasks, task_number)
    except ValueError:
        return jsonify({"error": "Invalid date"}), 404
    except IndexError:
        return jsonify({"error": "Invalid task number"}), 400

    
    save_history(history)
        
    return jsonify({"status": "task done from history"})

@app.route('/history/<date>/tasks/<int:task_number>', methods=['DELETE'])
def history_remove(date, task_number):

    history = load_history()

    try: 
        tasks = get_tasks_by_date(history, date)
        delete_task(tasks, task_number)
    except ValueError:
        return jsonify({"error": "Invalid date"}), 404
    except IndexError:
        return jsonify({"error": "Invalid task number"}), 400

    save_history(history)
        
    return jsonify({"status": "task deleted from history"})

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=8000)