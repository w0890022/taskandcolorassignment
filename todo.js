/*----------------------------------------------------------------------------------------------
*Name: Samantha Toye
*Student ID: 0890022
*Assignment: Question 1: Task Manager
*Date Last Modified: 06/24/2026
* ---------------------------------------------------------------------------------------------*/
// getting the elements from the html taskCount, taskForm, taskInput, prioritySelect, filterBtn, clearCompletedBtn, taskList
const taskCount = document.getElementById('taskCount');
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const filterBtn = document.querySelectorAll('.filterBtn');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const taskList = document.getElementById('taskList');

//global tracter for all, active, completed filters
let activeFilter = 'all';

//add the count function everytime a task is added, completed, edited or deleted
function updateTaskCount(){
    const activeTasks = taskList.querySelectorAll('li:not(.completed)').length;
    taskCount.textContent = `${activeTasks} ${activeTasks === 1 ? 'task' : 'tasks'} remaining`;
}
//hide or show active filters
function viewFilter() {
    const totalTasks = taskList.querySelectorAll('li');
    totalTasks.forEach(function(li) {
        const isComplete = li.classList.contains('completed');
        if (activeFilter === 'all') { //show all tasks
            li.style.display = '';
        } else if (activeFilter === 'active') { //hide all completed, show active tasks
            li.style.display = isComplete ? 'none' : '';
        } else if (activeFilter === 'completed') { // show completed, hide active tasks
            li.style.display = isComplete ? '' : 'none';
        }
    });
}

//form submission core requirements use addEventListener for everything listen for submit event taskForm
taskForm.addEventListener('submit', function(event){
    event.preventDefault(); //use the preventDefault so page doesnt reload
    const taskText = taskInput.value.trim();
    const priorityLevel = prioritySelect.value;
//return function for empty or whitespace
    if (taskText === ''){ return;
}
//apply the class priority-high or priority-normal to the <li> dropdown value
const li = document.createElement('li');
//priorityLevel in the listener 
li.classList.add(priorityLevel === 'high' ? 'priority-high' : 'priority-normal');

//using innerHTML for li adding an edit and delete button 
li.innerHTML = `
<input type="checkbox" class="task-checkbox">
<span class="taskText">${taskText}</span>
<span class="task-priority-label">(${priorityLevel})</span>
<button class="edit-btn">Edit</button>
<button class="delete-btn">Delete</button>
`;
//put the new <li> in the <ul> 
taskList.appendChild(li);
//show or hide active tasks
viewFilter();
//update the count when a new task is added
updateTaskCount();
//clear the field for next task
taskInput.value = '';
});

//event delegation listen for clicks in the new <ul>
taskList.addEventListener('click', function(event){
const newEvent = event.target;
const li = newEvent.closest('li');

//return function clicked checkbox
if (!li) return; //stops here
if (newEvent.classList.contains('task-checkbox')){//if box is clicked
    li.classList.toggle('completed', newEvent.checked);
//show or hide active tasks
viewFilter();
//update the count
    updateTaskCount();
}
if (newEvent.classList.contains('delete-btn')){ //if delete button was clicked
    li.remove();
//update the count
updateTaskCount();    
}
if (newEvent.classList.contains('edit-btn')){ //if edit was clicked
    const textEdit = li.querySelector('.taskText');
    const currentText = textEdit.textContent;
    const newText = prompt('Edit your task:', currentText);
    if (newText !== null && newText.trim() !== ''){//check the text wasnt empty
        textEdit.textContent = newText.trim();
    //update the count
    updateTaskCount();    
    }
}
});
//clear input with the escape key press
taskInput.addEventListener('keydown', function(event){
    if (event.key === 'Escape'){ 
        taskInput.value = '';
    }
});
//loop through each filter button
filterBtn.forEach(function(button){
    button.addEventListener('click', function() {// remove the active class from all buttons
        filterBtn.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        activeFilter = button.getAttribute('data-filter'); //grab all, active, or completed
        viewFilter();//show the tasks
    });
});
//clear completed clears all completed tasks at once
clearCompletedBtn.addEventListener('click', function() {
    const completedTasks = taskList.querySelectorAll('li.completed');
    completedTasks.forEach(function(li) {
        li.remove();
    });
});
// run the function updateTaskCount to display count
updateTaskCount();
