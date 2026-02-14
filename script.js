console.log("JS connected");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];//save tasks after refresh or execute empty array

const addButton = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.querySelector("#taskList");

function addTask() {//add task  just by clicking enter key
          if(taskInput.value.trim() === "") {
            return;
        }
        tasks.push({
            text: taskInput.value.trim(),
            completed: false
        });
        taskInput.value = "";
        renderTasks();
    }

function renderTasks() { 
    taskList.innerHTML = '';

    for (let i = 0; i < tasks.length; i++) {

        const li = document.createElement('li');

        if (tasks[i].completed) {
            li.textContent = "✔ " + tasks[i].text;
        } else {
            li.textContent = tasks[i].text;
        }

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Toggle";

        completeBtn.addEventListener("click", function() {
            tasks[i].completed = !tasks[i].completed;
            renderTasks();
        });

        li.appendChild(completeBtn);

        
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function() {
            tasks.splice(i, 1);
            renderTasks();
        });
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }
    localStorage.setItem("tasks",JSON.stringify(tasks));//save tasks even after refresh
    
    }


addButton.addEventListener("click", addTask);//Button click

taskInput.addEventListener("keydown", function(event) { //Enter key press
    if (event.key === "Enter") {
        addTask();
    }
});
    renderTasks();

