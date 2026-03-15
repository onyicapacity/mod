document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    displayGreeting();
});

function displayGreeting() {
    const hour = new Date().getHours();
    let greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
    const name = localStorage.getItem('studentName') || "Student";
    document.getElementById('greeting-area').innerHTML = `<h2>${greeting}, ${name}!</h2>`;
}

function saveProfile() {
    const name = document.getElementById('student-name').value;
    const mood = document.getElementById('mood-select').value;
    localStorage.setItem('studentName', name);
    localStorage.setItem('studentMood', mood);
    loadProfile();
}

function loadProfile() {
    if (localStorage.getItem('studentName')) {
        document.querySelector('.setup-area').style.display = 'none';
        document.getElementById('task-area').style.display = 'block';
        displayGreeting();
    }
    loadTasks();
}

// Task Functions
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function addTask() {
    const taskInput = document.getElementById('new-task');
    if (taskInput.value === '') return;
    tasks.push({ text: taskInput.value, completed: false });
    taskInput.value = '';
    saveAndRender();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.
stringify(tasks));
    loadTasks();
}



document.addEventListener('DOMContentLoaded', () => {
    // Time-based Greeting
    const hour = new Date().getHours();
    let welcome = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
    document.getElementById('greeting').innerText = `${welcome}! 👋`;
    loadData();
});

function setProfile() {
    const name = document.getElementById('studentName').value;
    const mood = document.getElementById('moodSelect').value;
    if (name) {
        localStorage.setItem('studentName', name);
        localStorage.setItem('studentMood', mood);
        showTracker(name, mood);
    }
}

function showTracker(name, mood) {
    document.querySelector('.setup').classList.add('hidden');
    document.getElementById('tracker').classList.remove('hidden');
    document.getElementById('displayName').innerText = name;
    document.getElementById('displayMood').innerText = mood;
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    if (taskInput.value === '') return;
    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push({ text: taskInput.value, completed: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
    renderTasks();
}

function toggleTask(index) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function removeTask(index) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.splice(index, 1
    );
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}


document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setGreeting();
});

// Time-based Greeting
function setGreeting() {
    const hour = new Date().getHours();
    const welcomeText = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
    document.getElementById('greeting').innerText = `${welcomeText}!`;
}

// LocalStorage Persistence
function saveData() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        tasks.push({
            text: li.querySelector('span').innerText,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('studentName', document.getElementById('studentName').value);
    updateTaskCount();
}

function loadData(){
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const name = localStorage.getItem('studentName') || "";
    document.
getElementById('studentName').value = name;
    if (name) {
        showTracker(name, localStorage.getItem('studentMood') || "Neutral");
    }}


