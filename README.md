# ✅ To-Do List App

A clean, fully functional To-Do List web app built with vanilla HTML, CSS, and JavaScript. Add tasks with a **due date and time**, mark them complete, edit them, and delete them — all saved locally in your browser.

---

## 📸 Preview

A card-style UI with a task input, date/time pickers, and a live task list — no frameworks, no dependencies.

---

## 🚀 Features

- ➕ Add tasks with an optional **due date** and **due time**
- ✓ Mark tasks as **complete/incomplete** (toggleable)
- ✏️ **Edit** task text, date, and time
- 🗑️ **Delete** tasks
- 🔴 **Overdue highlighting** — past-due incomplete tasks show the date in red
- 💾 **LocalStorage** — tasks persist after closing or refreshing the browser
- 📅 Date displayed in `DD/MM/YYYY` format
- ⏰ Time displayed in `12-hour AM/PM` format

---

## 📁 Project Structure

```
To-Do-List/
├── To_do_list.html   # Main HTML structure
├── toDo.css          # Styling and layout
└── toDo.js           # Task logic, rendering, localStorage
```

---

## 🛠️ How to Run

1. **Download or clone** this repository
2. Open `To_do_list.html` in any modern browser

No installs, no build steps required.

> 💡 Use the **Live Server** extension in VS Code for auto-reload while editing.

---

## 🧠 How It Works

Tasks are stored as an array of objects in `localStorage`:

```js
{
  text: "Buy groceries",
  date: "2025-06-15",
  time: "10:30",
  completed: false
}
```

On every change (add / edit / delete / complete), the array is saved via:

```js
localStorage.setItem("tasks", JSON.stringify(tasks));
```

And loaded on page start via:

```js
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
```

### Overdue Detection

```js
function isOverdue(dateStr, timeStr) {
    if (!dateStr) return false;
    const now = new Date();
    const due = new Date(`${dateStr}T${timeStr || "23:59"}`);
    return due < now;
}
```

If no time is set, the deadline defaults to end of that day (`23:59`).

---

## ⚙️ Technologies Used

| Technology | Purpose                        |
|------------|--------------------------------|
| HTML5      | Structure & input fields       |
| CSS3       | Styling, layout, overdue state |
| JavaScript | Task logic & localStorage      |

---

## 📋 Task Actions

| Button | Action                              |
|--------|-------------------------------------|
| ✓      | Mark task complete                  |
| ↩      | Mark task incomplete (undo)         |
| Edit   | Update text, date, and time         |
| Delete | Remove task permanently             |

---

## 🔄 Changelog

### v2.0
- Added **date** and **time** fields per task
- Added **overdue highlighting** in red
- Improved button styles (green complete, red delete)
- Complete button now toggles back to incomplete (↩)
- Edit now also allows updating date and time

### v1.0
- Basic add, complete, edit, delete
- LocalStorage persistence

---

## 📄 License

This project is open source and free to use for learning purposes.
