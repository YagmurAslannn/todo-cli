# Bug Reports

Severity: **High** (app breaks or data is lost), **Medium** (wrong behavior), **Low** (small or cosmetic)
Status: **Open**, **Fixed**, **Closed**

---

## BUG-001: Task number 0 deletes the last task

- **Severity:** Medium
- **Status:** Fixed
- **Steps to reproduce:** In the terminal app, choose "delete" and enter `0`
- **Expected:** An error message, nothing is deleted
- **Actual:** The last task in the list is deleted, because Python reads index `-1` as the last item
- **Root cause:** Numbers below 1 were not validated before being used as an index
- **Fix:** `validate_list_number` raises `IndexError` for numbers below 1

---

## BUG-002: Pressing Enter adds the task twice and can crash the server

- **Severity:** High
- **Status:** Fixed
- **Steps to reproduce:** In the web interface, type a task and press Enter
- **Expected:** The task is added once
- **Actual:** Two requests are sent at the same time. Sometimes the task is added twice, sometimes `todo.json` gets corrupted and the server returns 500
- **Root cause:** The Enter handler called both `addButton.click()` and `addTask()`
- **Fix:** Kept only one call in the Enter handler

---

## BUG-003: Tasks with only spaces can be added

- **Severity:** Low
- **Status:** Fixed (web interface)
- **Steps to reproduce:** Type only spaces in the input and click Add
- **Expected:** Nothing is added
- **Actual:** An empty-looking task appears in the list
- **Fix:** The input is trimmed with `trim()` and empty text is ignored
- **Note:** The fix is only in the frontend. See TC-014 to check the API.

---

## BUG-004: API accepts tasks with only spaces (POST /tasks)

- **Severity:** Medium
- **Status:** Fixed (Server Side)
- **Steps to reproduce:** Type only spaces in the API: curl -i -X POST http://127.0.0.1:8000/tasks -H "Content-Type: application/json" -d '{"text": "   "}'
- **Expected:** 400 error, nothing is added
- **Actual:** 200 OK "new task added", and the list contains {"done": false, "text": "   "}
- **Root cause:** POST /tasks saved the text without checking it. Only the frontend checked for empty text.
- **Fix:** POST /tasks now strips the text and returns 400 "Invalid text" if it is empty. Retested with TC-014: Pass.

## BUG-005: API crashes with 500 when "text" is missing (POST /tasks)

- **Severity:** Medium
- **Status:** Fixed
- **Steps to reproduce:** curl -i -X POST http://127.0.0.1:8000/tasks -H "Content-Type: application/json" -d '{}'
- **Expected:** 400 error, nothing is added
- **Actual:** 500 Internal Server Error
- **Root cause:** POST /tasks read the text with new_task['text'], which raises a KeyError when the key is missing. The error was not handled, so Flask returned 500.
- **Fix:** POST /tasks now get the text or "" and returns 400 "Invalid text" if it is empty. Retested with TC-017: Pass.


## BUG-006: API crashes with 500 when adding text that is a number, not a string (POST /tasks)

- **Severity:** Medium
- **Status:** Fixed
- **Steps to reproduce:** curl -i -X POST http://127.0.0.1:8000/tasks -H "Content-Type: application/json" -d '{"text": 123}'
- **Expected:** 400 error, nothing is added
- **Actual:** 500 Internal Server Error
- **Root cause:** POST /tasks called .strip() on the value without checking its type. Numbers have no .strip() method, so Python raised an AttributeError. The error was not handled, so Flask returned 500.
- **Fix:** POST /tasks now checks that the text is a string with isinstance and returns 400 "Invalid text" otherwise. Retested with TC-018: Pass.