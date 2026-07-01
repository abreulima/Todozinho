const inputField = document.getElementById("task");
const todoList = document.getElementById("todoList");

var id = 0;

function displayAlert()
{
    //alert(inputField.value);

    if (inputField.value == "")
        return ;

    const newTask = document.createElement("li");
    newTask.innerText = inputField.value;
    newTask.id = id++;

    // Remove X
    const removeX = document.createElement("span");
    removeX.innerHTML = " (X)";    
    newTask.appendChild(removeX);
    
    removeX.onclick = function () 
    {
        todoList.removeChild(newTask);
    };

    todoList.appendChild(newTask);


}

//displayAlert();

