
const inputBox = document.querySelector('input[type="text"]');
const addButton = document.querySelector('input[type="button"]');
const todoList = document.querySelector('.ToDOList');

addButton.addEventListener('click', () => {
    const task = inputBox.value.trim();

    if (task === '') {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement('li');
    li.textContent = task;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'DElET';
    deleteBtn.style.marginLeft = '10px';
    deleteBtn.style.color = 'red';
    deleteBtn.style.border = 'none';
    deleteBtn.style.background = 'transparent';
    deleteBtn.style.cursor = 'pointer';
    deleteBtn.style.fontSize = '16px';

    deleteBtn.addEventListener('click', () => {
        todoList.removeChild(li);
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    inputBox.value = '';
});
