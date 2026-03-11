var taskList = [];
const taskDisplay = document.querySelector(".task-display");
let activeFilter = {
    categoria: null,
    prioridade: null
};

const qttTotal = document.getElementById("qtt-total")
const qttPendant = document.getElementById("qtt-pendant");
const qttComplete = document.getElementById("qtt-complete");

function updateDashboard(){
    const total = Number(qttTotal.textContent);
    const pendent = taskList.length;
    const completed = total - pendent;

    qttPendant.textContent = pendent;
    qttComplete.textContent = completed;
}

/* Lista as tarefas e aplica filtros */
function renderTasks(){
    taskDisplay.innerHTML = "";
    
    let filteredTasks = taskList;
    if (activeFilter.categoria){
        filteredTasks = filteredTasks.filter(task => task.category === activeFilter.categoria);
    }
    if (activeFilter.prioridade){
        filteredTasks = filteredTasks.filter(task => task.priority === activeFilter.prioridade);
    }

    if (filteredTasks.length === 0){
        taskDisplay.innerHTML = "Nenhuma tarefa disponível";
        updateDashboard();
        return;
    }

    filteredTasks.forEach((task, index) => {
        const taskItem = document.createElement("div");
        taskItem.classList.add("task-item");

        taskItem.innerHTML = `
            <div>
                <button class="complete-btn" data-index="${index}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-icon lucide-circle"><circle cx="12" cy="12" r="10"/></svg></button>
                
                <div>
                    <h1>${task.category}</h1>
                    <p>${task.description}</p>
                </div>
            </div>

            <div>
                <p>${task.date}</p>

                <button class="delete-btn" data-index="${index}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
            </div>
        `;

        taskItem.classList.add(task.priority);
        taskDisplay.appendChild(taskItem);
    });
    updateDashboard();
}

const addForm = document.getElementById("add-form");

/* Função para adicionar uma nova tarefa */
addForm.addEventListener("submit", function(event){
    event.preventDefault();

    const category = document.getElementById("add-category").value;
    const description = document.getElementById("add-description").value;
    const date = document.getElementById("add-date").value;
    const priority = document.getElementById("add-priority").value;

    console.log(category);

    const newTask = {category, description, date, priority};
    taskList.push(newTask);

    let total = Number(qttTotal.textContent);
    qttTotal.textContent = total + 1;

    addDisplay.classList.remove("active");
    renderTasks();
});

/* Função para completar uma tarefa */
function completeTask(index){
    taskList.splice(index, 1);
    renderTasks();
}

/* Função para deletar uma tarefa */
function deleteTask(index){
    taskList.splice(index, 1);
    document.getElementById("qtt-total").textContent--;
    renderTasks();
}

taskDisplay.addEventListener("click", function(event){
    const completeBtn = event.target.closest(".complete-btn");
    const deleteBtn = event.target.closest(".delete-btn");

    if(completeBtn){
        const index = completeBtn.dataset.index;
        completeTask(index);
    }

    if(deleteBtn){
        const index = deleteBtn.dataset.index;
        deleteTask(index);
    }
});