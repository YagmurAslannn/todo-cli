# Test Cases

Status values: **Pass**, **Fail**, **Not run**, **Blocked**

## Automated (pytest)

| ID | What is tested | Steps | Expected result | Status |
|----|----------------|-------|-----------------|--------|
| TC-001 | New day starts empty | Call `get_today_tasks` with an empty history | Returns `[]`, history has 1 entry with today's date | Pass |
| TC-002 | Existing day is not duplicated | Call `get_today_tasks` when today is already in history | Returns the existing tasks, history still has 1 entry | Pass |
| TC-003 | Toggle a task to done | Call `toggle_done` on a task with `done: False` | Task's `done` becomes `True` | Pass |
| TC-004 | Task number 0 is rejected | Call `validate_list_number` with 0 | Raises `IndexError` | Pass |
| TC-005 | Negative task number is rejected | Call `validate_list_number` with -5 | Raises `IndexError` | Pass |
| TC-015 | Too large task number is rejected | Call `toggle_done` with a list of 1 task and task number 99 | Raises `IndexError` | Pass |

## Manual (web interface)

| ID | What is tested | Steps | Expected result | Status |
|----|----------------|-------|-----------------|--------|
| TC-006 | Add a task with the button | 1. Type "Buy milk" 2. Click Add | Task appears once in the To Do list | Not run |
| TC-007 | Add a task with Enter | 1. Type "Buy milk" 2. Press Enter | Task appears **once** (not twice) | Not run |
| TC-008 | Empty task is ignored | 1. Leave the input empty 2. Click Add | Nothing is added | Not run |
| TC-009 | Spaces-only task is ignored | 1. Type only spaces 2. Click Add | Nothing is added | Not run |
| TC-010 | Mark a task as done | 1. Add a task 2. Click its checkbox | Task moves to the Done list with a line through it | Not run |
| TC-011 | Delete a task | 1. Add a task 2. Click Delete | Task disappears from the list | Not run |

## Manual (API with curl)

| ID | What is tested | Steps | Expected result | Status |
|----|----------------|-------|-----------------|--------|
| TC-012 | Delete with task number 0 when there is no task | `curl -X DELETE http://127.0.0.1:8000/tasks/0` | 400 error, no task is deleted | Pass |
| TC-013 | History for a date that doesn't exist | `curl http://127.0.0.1:8000/history/1999-01-01` | 404 error | Pass |
| TC-014 | Spaces-only task through the API | `curl -X POST` to `/tasks` with `{"text": "   "}` | Task is rejected | Pass (retested after BUG-004 fix)|
| TC-016 | Delete with task number 0 when there is task | `curl -X DELETE http://127.0.0.1:8000/tasks/0` | 400 error, no task is deleted | Pass |
| TC-017 | Add empty dictionary without "text" | `curl -i -X POST http://127.0.0.1:8000/tasks -H "Content-Type: application/json" -d '{}'` | 400 error, nothing is added | Pass (retested after BUG-005 fix) |
| TC-018 | Add text that is a number, not a string | `curl -i -X POST http://127.0.0.1:8000/tasks -H "Content-Type: application/json" -d '{"text": 123}'` | 400 error, nothing added | Pass (retested after BUG-006 fix)|
| TC-019 | A history task that doesn't exist | `curl -i -X PATCH http://127.0.0.1:8000/history/1999-01-01/tasks/1/done` | 404 error, invalid date | Pass |
| TC-020 | No JSON at all | `curl -i -X POST http://127.0.0.1:8000/tasks -d 'hello'` | 415 Unsupported Media Type | Pass |
| TC-021 | A history task that doesn't exist | `curl -i -X PATCH http://127.0.0.1:8000/history/2026-12-08/tasks/99/done` | 400 error, invalid task number | Pass |