from todo import get_today_tasks, toggle_done, validate_list_number
import pytest


def test_today_tasks():
    history = []  # empty history: a new day
    today = "2026-12-14"
    result = get_today_tasks(today, history)  # run the function
    assert result == []  # new day has no tasks yet
    assert len(history) == 1  # today was added to history
    assert history[0]["date"] == today  # the added day has the right date


def test_today_tasks_existing_day():
    history = [  # today is already in history, with one task
        {"date": "2026-12-14", "tasks": [
            {"text": "Buy milk", "done": False}
        ]}
    ]
    today = "2026-12-14"
    result = get_today_tasks(today, history)  # run the function
    assert result == [  # we get the task that was already there
        {"text": "Buy milk", "done": False}
    ]
    assert len(history) == 1  # no new day added, so no duplicate


def test_toggle_done():
    tasks = [{"text": "Buy milk", "done": False}]  # one task, not done
    task_number = 1
    result = toggle_done(tasks, task_number)  # mark task 1 as done
    assert result == [{"text": "Buy milk", "done": True}]  # returned list is updated
    assert tasks[0]["done"] == True  # the original list changed too

def test_task_number_zero():
    with pytest.raises(IndexError):
        validate_list_number(0)


def test_task_number_negative():
    with pytest.raises(IndexError):
        validate_list_number(-5)


def test_large_number_toggle():
    with pytest.raises(IndexError):
        toggle_done([{"text": "Buy milk", "done": False}] , 2)