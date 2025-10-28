import { renderTasks } from "./dom.js";

let tasks =[];

function addTask(text){
    const newTask ={
        id: Date.now(),
        text,
        completed:false,
    };
    tasks.push(newTask);
    renderTasks(tasks, toggleComplete, deleteTask);
    updateCounter();

}

const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');

form.addEventListener('submit', (e) =>{
    e.preventDefault();
    const text = input.value.trim();
    if (text !== '') {
        addTask(text);
        input.value ='';
    }
})

function toggleComplete(id){
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks(tasks, toggleComplete, deleteTask);
        updateCounter();
    }
}

function deleteTask (id){
    tasks = tasks.filter (t => t.id !==id);
    renderTasks(tasks, toggleComplete, deleteTask);
    updateCounter();
}

const clearBTN = document.querySelector(('#clear-completed'));

clearBTN.addEventListener('click', ()=>{
    tasks= tasks.filter(t=> !t.completed);
    renderTasks(tasks, toggleComplete, deleteTask);
    updateCounter();
});

const filterButtons = document.querySelectorAll('.filter-btn');
let currentFilter='all';

filterButtons.forEach(button =>{
    button.addEventListener('click', ()=>{
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        currentFilter=button.dataset.filter;
        applyFilter();

    });
});

function applyFilter(){
    let filteredTasks =[];

    if (currentFilter === 'active'){
        filteredTasks = tasks.filter (t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    } else {
        filteredTasks =tasks;
    }
    renderTasks(filteredTasks, toggleComplete, deleteTask);
    updateCounter();
}

function updateCounter(){
    const counter = document.querySelector('#task-counter');
    const activeTasks = tasks.filter (t =>!t.completed).length;
    const totalTasks = tasks.length;

    if (totalTasks === 0){
        counter.textContent = 'No tasks';
    }else if (activeTasks === 0){
        counter.textContent =`${totalTasks} done!`;
    }else {
        counter.textContent =`${activeTasks} of ${totalTasks} left`;
    }

}

renderTasks(tasks, toggleComplete, deleteTask);
updateCounter();