const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const API = 'http://localhost:3000/todos';

// Render tasks
async function loadTasks() {
  const res = await fetch(API);
  const todos = await res.json();
  taskList.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = async () => {
      await fetch(`${API}/${todo.id}`, { method: 'DELETE' });
      loadTasks();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Add task
addBtn.addEventListener('click', async () => {
  const text = taskInput.value.trim();
  if(text !== '') {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    taskInput.value = '';
    loadTasks();
  }
});

loadTasks();
