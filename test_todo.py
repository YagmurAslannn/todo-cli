from todo import get_today_tasks, toggle_done

def test_today_tasks():
    history = []
    today = "2026-12-14"
    result = get_today_tasks(today, history)
    assert result == []
    assert len(history) == 1
    assert history[0]["date"] == today

def test_today_tasks_existing_day():
    history = [
    {"date": "2026-12-14", "tasks": [
        {"text": "Buy milk", "done": False}
        ]
    }]
    today = "2026-12-14"
    result = get_today_tasks(today, history)   
    assert result == [ 
        {"text": "Buy milk", "done": False}
    ]
    assert len(history) == 1

def test_toggle_done():
    tasks = [{"text": "Buy milk", "done": False}]
    task_number = 1
    result = toggle_done(tasks, task_number)
    assert result == [{"text": "Buy milk", "done": True}]
    assert tasks[0]["done"] == True

