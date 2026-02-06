let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const statusInput = document.getElementById("statusInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

document.getElementById("addBtn").addEventListener("click", addTask);
document.getElementById("deleteAllBtn").addEventListener("click", deleteAll);
searchInput.addEventListener("keyup", renderTasks);

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    if (taskInput.value === "") {
        alert("Task tidak boleh kosong!");
        return;
    }

    tasks.push({
        text: taskInput.value,
        date: dateInput.value,
        status: statusInput.value
    });

    taskInput.value = "";
    dateInput.value = "";
    statusInput.value = "";

    saveTasks();
    renderTasks();
}

function toggleStatus(index) {
    tasks[index].status =
        tasks[index].status === "pending" ? "completed" : "pending";
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newTask = prompt("Edit task:", tasks[index].text);
    if (newTask) {
        tasks[index].text = newTask;
        saveTasks();
        renderTasks();
    }
}

function editStatus(index, value) {
    tasks[index].status = value;
    saveTasks();
}

function deleteTask(index) {
    if (confirm("Hapus task ini?")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
}

function deleteAll() {
    if (confirm("Hapus semua task?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

function renderTasks() {
    taskList.innerHTML = "";

    const keyword = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task => {
        return (
            task.text.toLowerCase().includes(keyword) ||
            (task.date && task.date.includes(keyword)) ||
            task.status.toLowerCase().includes(keyword)
        );
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML =
            `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }

    filteredTasks.forEach((task, index) => {
        taskList.innerHTML += `
            <tr>
                <td>${task.text}</td>
                <td>${task.date || "-"}</td>
                <td>
                    <select class="status-select" onchange="editStatus(${index}, this.value)">
                        <option value="pending" ${task.status === "pending" ? "selected" : ""}>Pending</option>
                        <option value="completed" ${task.status === "completed" ? "selected" : ""}>Completed</option>
                    </select>
                </td>
                <td>
                    <button class="action-btn edit" onclick="editTask(${index})">Edit</button>
                    <button class="action-btn delete" onclick="deleteTask(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

renderTasks();
