const toDoForm = document.getElementById("todo-form");
const toDoInput = document.querySelector("#todo-input");
const toDoTime = document.querySelector("#todo-time");
const toDoList = document.getElementById("todo-list");
const pinnedList = document.getElementById("pinned-list");
const pinnedTitle = document.getElementById("pinned-title");
const focusedDateDisplay = document.getElementById("focused-date");

const TODOS_KEY = "calendar_todos";
let allToDos = JSON.parse(localStorage.getItem(TODOS_KEY)) || {};

const now = new Date();
let selectedDate = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

function saveToDos() {
    localStorage.setItem(TODOS_KEY, JSON.stringify(allToDos));
}

function deleteToDo(id) {
    allToDos[selectedDate] = allToDos[selectedDate].filter((toDo) => toDo.id !== id);
    saveToDos();
    displayToDos(selectedDate);
}

function togglePin(id) {
    const todo = allToDos[selectedDate].find(t => t.id === id);
    if (todo) {
        todo.pinned = !todo.pinned;
        saveToDos();
        displayToDos(selectedDate);
    }
}

function paintToDo(newTodo, targetList) {
    const li = document.createElement("li");
    li.id = newTodo.id;
    if (newTodo.pinned) li.classList.add("pinned");

    const content = document.createElement("span");
    content.innerText = `${newTodo.time} | ${newTodo.text}`;

    const btnContainer = document.createElement("div");
    
    const pinBtn = document.createElement("button");
    pinBtn.innerText = newTodo.pinned ? "📍" : "📌";
    pinBtn.addEventListener("click", () => togglePin(newTodo.id));

    const delBtn = document.createElement("button");
    delBtn.innerText = "❌";
    delBtn.addEventListener("click", () => deleteToDo(newTodo.id));

    btnContainer.appendChild(pinBtn);
    btnContainer.appendChild(delBtn);
    li.appendChild(content);
    li.appendChild(btnContainer);
    targetList.appendChild(li);
}

function displayToDos(date) {
    selectedDate = date;
    focusedDateDisplay.innerText = `${date}의 일정`;
    toDoList.innerHTML = "";
    pinnedList.innerHTML = "";

    const currentToDos = allToDos[selectedDate] || [];
    
    // 1. 시간순 정렬
    currentToDos.sort((a, b) => a.time.localeCompare(b.time));

    // 2. 핀 고정 항목과 일반 항목 분리하여 표시
    const pinnedItems = currentToDos.filter(t => t.pinned);
    const normalItems = currentToDos.filter(t => !t.pinned);

    if (pinnedItems.length > 0) {
        pinnedTitle.classList.remove("hidden");
        pinnedItems.forEach(todo => paintToDo(todo, pinnedList));
    } else {
        pinnedTitle.classList.add("hidden");
    }

    normalItems.forEach(todo => paintToDo(todo, toDoList));
}

function handleToDoSubmit(event) {
    event.preventDefault();
    const newTodoObj = {
        text: toDoInput.value,
        time: toDoTime.value,
        id: Date.now(),
        pinned: false,
        notified: false
    };
    toDoInput.value = "";
    toDoTime.value = "";

    if (!allToDos[selectedDate]) allToDos[selectedDate] = [];
    allToDos[selectedDate].push(newTodoObj);
    saveToDos();
    displayToDos(selectedDate);
}

toDoForm.addEventListener("submit", handleToDoSubmit);

function checkNotifications() {
    const now = new Date();
    const curDate = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const curTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    if (allToDos[curDate]) {
        allToDos[curDate].forEach(todo => {
            if (todo.time === curTime && !todo.notified) {
                alert(`[알림] ${todo.text} 시간이 되었습니다!`);
                todo.notified = true;
                saveToDos();
            }
        });
    }
}

setInterval(checkNotifications, 10000);
displayToDos(selectedDate);
window.updateSelectedDate = displayToDos;
