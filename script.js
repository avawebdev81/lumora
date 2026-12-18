// index html 

const quotes = document.querySelector(".container");
const button = document.querySelector(".enter-button");

if (quotes && button){

    const container = document.createElement("p");
    container.textContent = "You are doing enough";
    
    
    const buttonParent = button.parentElement;
    
    quotes.insertBefore(container, buttonParent);
}

/* home html page*/

let tasks = [];
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = savedTasks.map(function(task) {
        if (typeof task === "string"){
            return {
                text: task, completed: false
            };
        }
        return task;
    });
}
loadTasks();
displayTasks();
function displayTasks(){
    tasks.forEach(function(task){
       createTaskCard(task);
    });
}
function createTaskCard(task) {
     const taskCard = document.createElement("div");
     taskCard.classList.add("task-card");

     const newCheckBox = document.createElement("input");
     newCheckBox.type = "checkbox";
   newCheckBox.checked = task.completed;
   newCheckBox.addEventListener("change", function(){
     if (newCheckBox.checked){
            taskLabel.classList.add("completed");
        }else {
            taskLabel.classList.remove("completed");
        }
        task.completed = newCheckBox.checked;
        saveTasks();
    });
    taskCard.appendChild(newCheckBox);

   const taskLabel = document.createElement("span");
   taskLabel.textContent = task.text;
   taskCard.appendChild(taskLabel);
    
   if(task.completed) {
    taskLabel.classList.add("completed");
   }
   
   taskCard.addEventListener("click", function(event){
    if (event.target !== newCheckBox && event.target !== menuButton) {
        newCheckBox.click();
    }
   });
   const menuButton = document.createElement("button");
   menuButton.textContent = "⋮";
   const taskMenu = document.createElement("div");
   taskMenu.classList.add("task-menu"); 

   const editButton = document.createElement("button");  
   editButton.textContent = "Edit";
   
   const deleteButton = document.createElement("button");
   deleteButton.textContent = "Delete";

   taskMenu.appendChild(editButton);

   editButton.addEventListener("click", function(event){
    event.stopPropagation();
    taskMenu.classList.remove("show");

    document.querySelectorAll(".edit-box").forEach(function(box){
        box.remove();
    });
    const editBox = document.createElement("div");
    editBox.classList.add("edit-box");

    const editInput = document.createElement("input");
    editInput.type = "text";

    editInput.value = taskLabel.textContent;
    const saveButton = document.createElement("button");
    saveButton.textContent = "save";

    const cancelButton = document.createElement("button");
    cancelButton.textContent = "cancel";

    editBox.appendChild(editInput);
    editBox.appendChild(saveButton);
    editBox.appendChild(cancelButton);

    taskCard.appendChild(editBox);

    editBox.addEventListener("click", function(event){
        event.stopPropagation();
    });
    saveButton.addEventListener("click", function(){
        const newTaskText = editInput.value.trim();
        if (newTaskText !== "") {
            task.text = newTaskText;
            taskLabel.textContent = newTaskText;
            saveTasks();
        }

        editBox.remove();

    });
    cancelButton.addEventListener("click", function(){
        editBox.remove();
    });
   });
   
   taskMenu.appendChild(deleteButton);
   deleteButton.addEventListener("click", function(){
    taskMenu.classList.remove("show");
    tasks = tasks.filter(t => t !== task);
    saveTasks();
    taskCard.remove();
   });
   taskCard.appendChild(taskMenu);
   menuButton.addEventListener("click", function(){
    taskMenu.classList.toggle("show");
   });
   taskCard.appendChild(menuButton);
    document.querySelector(".daily-checklist").appendChild(taskCard);
}


const checkboxes = document.querySelectorAll(".daily-checklist input[type='checkbox']");

checkboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function(){
        if (checkbox.checked){
            checkbox.parentElement.classList.add("completed");
        }else {
            checkbox.parentElement.classList.remove("completed");
        }
    });
});

const addTaskButton = document.getElementById("add-task");

const taskInput = document.getElementById("task-input");


addTaskButton.addEventListener("click", function(){
    const taskText = taskInput.value.trim();
    
    if (taskText === ""){
        return;
    }
    tasks.push({
        text: taskText, completed: false
    });
    saveTasks();
   
    createTaskCard(tasks[tasks.length - 1]);
    taskInput.value = "";
});



const moodButtons = document.querySelectorAll(".mood-options button");
moodButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const selectedMood = button.textContent;
        localStorage.setItem("mood", selectedMood);
    });
});