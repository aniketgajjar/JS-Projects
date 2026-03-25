
        // Sabhi important elements ko select karna
        const taskInput = document.getElementById('taskInput');
        const addBtn = document.getElementById('addBtn');
        const taskList = document.getElementById('taskList');
        const emptyMessage = document.getElementById('emptyMessage');

        // Tasks ko store karne ke liye array
        let tasks = [];

        // Add button par click hone par
        addBtn.addEventListener('click', addTask);

        // Enter key press karne par bhi task add ho
        taskInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        // Task add karne ka function
        function addTask() {
            const taskText = taskInput.value.trim();
            
            // Agar input khali hai to return kar do
            if (taskText === '') {
                alert('Kuch to likho!');
                return;
            }

            // Naya task object banao
            const task = {
                id: Date.now(),
                text: taskText,
                completed: false
            };

            // Task ko array mein add karo
            tasks.push(task);

            // Input field ko khali karo
            taskInput.value = '';

            // UI ko update karo
            renderTasks();
        }

        // Tasks ko screen par dikhane ka function
        function renderTasks() {
            // Pehle list ko khali karo
            taskList.innerHTML = '';

            // Agar koi task nahi hai
            if (tasks.length === 0) {
                emptyMessage.style.display = 'block';
                return;
            }

            emptyMessage.style.display = 'none';

            // Har task ke liye ek list item banao
            tasks.forEach(function(task) {
                const li = document.createElement('li');
                li.className = 'task-item';
                if (task.completed) {
                    li.className += ' completed';
                }

                // Checkbox banao
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'checkbox';
                checkbox.checked = task.completed;
                checkbox.addEventListener('change', function() {
                    toggleTask(task.id);
                });

                // Task text banao
                const span = document.createElement('span');
                span.className = 'task-text';
                span.textContent = task.text;

                // Delete button banao
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.textContent = 'Delete';
                deleteBtn.addEventListener('click', function() {
                    deleteTask(task.id);
                });

                // Sab elements ko list item mein add karo
                li.appendChild(checkbox);
                li.appendChild(span);
                li.appendChild(deleteBtn);

                // List item ko list mein add karo
                taskList.appendChild(li);
            });
        }

        // Task ko complete/incomplete toggle karne ka function
        function toggleTask(id) {
            tasks = tasks.map(function(task) {
                if (task.id === id) {
                    task.completed = !task.completed;
                }
                return task;
            });
            renderTasks();
        }

        // Task delete karne ka function
        function deleteTask(id) {
            tasks = tasks.filter(function(task) {
                return task.id !== id;
            });
            renderTasks();
        }

        // Shuru mein empty message dikhao
        renderTasks();