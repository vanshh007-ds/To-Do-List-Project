function getTodos() {
  return JSON.parse(localStorage.getItem('todos')) || [];
}

function saveTodos(todos) {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  const todos = getTodos();
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach((todo, idx) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.onclick = () => {
      todos[idx].completed = !todos[idx].completed;
      saveTodos(todos);
      renderTodos();
    };
    const span = document.createElement('span');
    span.textContent = todo.text;
    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => {
      todos.splice(idx, 1);
      saveTodos(todos);
      renderTodos();
    };
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

document.getElementById('todo-form').onsubmit = function(e) {
  e.preventDefault();
  const input = document.getElementById('todo-input');
  const todos = getTodos();
  todos.push({ text: input.value, completed: false });
  saveTodos(todos);
  input.value = '';
  renderTodos();
};

renderTodos();