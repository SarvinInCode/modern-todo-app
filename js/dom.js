export function renderTasks (tasks, onToggle, onDelete){
    const list=document.querySelector('#task-list');
    list.innerHTML = '';

    tasks.forEach(task => {
        const li=document.createElement('li');
        li.dataset.id = task.id;

        if (task.completed){
            li.classList.add('completed')
        }

        const span = document.createElement('span');
        span.textContent = task.text;
        span.classList.add('task-text');

        span.addEventListener('click',() => {
            onToggle(task.id);
        })

        const btn=document.createElement('button');
        btn.textContent = 'X';
        btn.classList.add('delete-btn');

        btn.addEventListener('click',() =>{
            onDelete(task.id);
        })

        li.appendChild(span);
        li.appendChild(btn);

        list.appendChild(li);
    });
}
