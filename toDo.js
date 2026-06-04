let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatDate(dateStr) {
    if (!dateStr) return null;
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
}

function formatTime(timeStr) {
    if (!timeStr) return null;
    const [hour, minute] = timeStr.split(":");
    const h = parseInt(hour);
    const ampm = h >= 12 ? "PM" : "AM";
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minute} ${ampm}`;
}

function isOverdue(dateStr, timeStr) {
    if (!dateStr) return false;
    const now = new Date();
    const due = new Date(`${dateStr}T${timeStr || "23:59"}`);
    return due < now;
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Mark overdue (only if not completed)
        if (!task.completed && isOverdue(task.date, task.time)) {
            li.classList.add("overdue");
        }

        // Task info block
        const taskInfo = document.createElement("div");
        taskInfo.classList.add("task-info");
        if (task.completed) taskInfo.classList.add("completed");

        const taskText = document.createElement("span");
        taskText.classList.add("task-text");
        taskText.textContent = task.text;

        // Date & time meta line
        const taskMeta = document.createElement("div");
        taskMeta.classList.add("task-meta");

        if (task.date) {
            const dateSpan = document.createElement("span");
            dateSpan.textContent = "📅 " + formatDate(task.date);
            taskMeta.appendChild(dateSpan);
        }

        if (task.time) {
            const timeSpan = document.createElement("span");
            timeSpan.textContent = "⏰ " + formatTime(task.time);
            taskMeta.appendChild(timeSpan);
        }

        taskInfo.appendChild(taskText);
        if (task.date || task.time) taskInfo.appendChild(taskMeta);

        // Action buttons
        const actions = document.createElement("div");
        actions.classList.add("actions");

        const completeBtn = document.createElement("button");
        completeBtn.classList.add("complete-btn");
        completeBtn.textContent = task.completed ? "↩" : "✓";
        completeBtn.title = task.completed ? "Mark incomplete" : "Mark complete";
        completeBtn.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => {
            const newText = prompt("Edit task:", task.text);
            if (newText === null) return;

            const newDate = prompt("Edit date (YYYY-MM-DD):", task.date || "");
            const newTime = prompt("Edit time (HH:MM):", task.time || "");

            if (newText.trim()) {
                tasks[index].text = newText.trim();
                tasks[index].date = newDate || "";
                tasks[index].time = newTime || "";
                saveTasks();
                renderTasks();
            }
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(taskInfo);
        li.appendChild(actions);
        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const dateInput = document.getElementById("taskDate");
    const timeInput = document.getElementById("taskTime");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: input.value.trim(),
        date: dateInput.value || "",
        time: timeInput.value || "",
        completed: false
    });

    input.value = "";
    dateInput.value = "";
    timeInput.value = "";

    saveTasks();
    renderTasks();
}

renderTasks();