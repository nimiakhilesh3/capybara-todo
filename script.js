const tasks = [];

const moods = [
  { pct: 0,   emoji: '🦫', text: 'Waiting for tasks... a little sleepy' },
  { pct: 1,   emoji: '🦫', text: 'Something to do! Getting comfy~' },
  { pct: 30,  emoji: '🛁', text: 'Enjoying a relaxing bath!' },
  { pct: 50,  emoji: '🌸', text: 'Half way there, so happy!' },
  { pct: 75,  emoji: '🌺', text: 'Almost there, practically glowing!' },
  { pct: 100, emoji: '✨', text: 'ALL DONE! Capybara is ECSTATIC!' },
];

const taskInput = document.getElementById('taskInput');
const taskList  = document.getElementById('taskList');
const emptyMsg  = document.getElementById('emptyMsg');
const bar       = document.getElementById('bar');
const mood      = document.getElementById('mood');
const capy      = document.getElementById('capy');

taskInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text: text, done: false, id: Date.now() });
  taskInput.value = '';
  render();
  updateMeter();
}

function toggleTask(id) {
  const task = tasks.find(function(t) { return t.id === id; });
  if (!task) return;
  task.done = !task.done;
  render();
  updateMeter();
  if (task.done) bounceCapy();
}

function deleteTask(id) {
  const index = tasks.findIndex(function(t) { return t.id === id; });
  if (index > -1) tasks.splice(index, 1);
  render();
  updateMeter();
}

function render() {
  if (tasks.length === 0) {
    taskList.innerHTML = '';
    taskList.appendChild(emptyMsg);
    return;
  }
  emptyMsg.remove();
  taskList.innerHTML = '';
  tasks.forEach(function(t) {
    const div = document.createElement('div');
    div.className = 'task' + (t.done ? ' done' : '');
    div.innerHTML =
      '<button class="task-check ' + (t.done ? 'checked' : '') + '" onclick="toggleTask(' + t.id + ')">' +
        (t.done ? '✓' : '') +
      '</button>' +
      '<span class="task-text">' + t.text + '</span>' +
      '<button class="del-btn" onclick="deleteTask(' + t.id + ')">×</button>';
    taskList.appendChild(div);
  });
}

function updateMeter() {
  if (tasks.length === 0) {
    bar.style.width = '0%';
    mood.textContent = moods[0].text;
    capy.textContent = moods[0].emoji;
    return;
  }
  const doneTasks = tasks.filter(function(t) { return t.done; }).length;
  const pct = Math.round((doneTasks / tasks.length) * 100);
  bar.style.width = pct + '%';
  let current = moods[1];
  for (let i = 0; i < moods.length; i++) {
    if (pct >= moods[i].pct) current = moods[i];
  }
  mood.textContent = current.text;
  capy.textContent = current.emoji;
}

function bounceCapy() {
  capy.classList.remove('bounce');
  void capy.offsetWidth;
  capy.classList.add('bounce');
  setTimeout(function() { capy.classList.remove('bounce'); }, 600);
}