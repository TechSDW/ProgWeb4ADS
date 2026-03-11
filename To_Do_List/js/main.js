const filterBtn = document.getElementById("filter-btn");
const filterDisplay = document.querySelector(".filter-display");

const priorityBtn = document.getElementById("priority-btn");
const categoryBtn = document.getElementById("category-btn");

const priorityOptions = document.querySelector(".priority-options");
const categoryOptions = document.querySelector(".category-options");

const priorityArrow = priorityBtn.querySelector("svg");
const categoryArrow = categoryBtn.querySelector("svg");

const optionButtons = document.querySelectorAll(".priority-options button, .category-options button");

const addDisplay = document.getElementById("add-area-display");
const addBtn = document.getElementById("add-btn");
const closeAddBtn = document.getElementById("close-add-btn");

addBtn.addEventListener("click", () => {
    addDisplay.classList.add("active");
});

closeAddBtn.addEventListener("click", () => {
    addDisplay.classList.remove("active");
});

filterBtn.addEventListener("click", () => {
    filterDisplay.classList.toggle("active");
    filterBtn.classList.toggle("open");
});

priorityBtn.addEventListener("click", () => {
    priorityOptions.classList.toggle("active");
    priorityArrow.classList.toggle("rotate");
});

categoryBtn.addEventListener("click", () => {
    categoryOptions.classList.toggle("active");
    categoryArrow.classList.toggle("rotate");
});

optionButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterDisplay.classList.remove("active");
        filterBtn.classList.remove("open");

        priorityOptions.classList.remove("active");
        categoryOptions.classList.remove("active");

        priorityArrow.classList.remove("rotate");
        categoryArrow.classList.remove("rotate");

        filterBtn.classList.add("filtered");
    });
});

document.querySelectorAll(".category-options button").forEach(button => {
    button.addEventListener("click", function(){
        activeFilter.categoria = this.textContent;
        categoryBtn.classList.add("filtered");
        renderTasks();
    })
});

document.querySelectorAll(".priority-options button").forEach(button => {
    button.addEventListener("click", function(){
        activeFilter.prioridade = this.textContent;
        priorityBtn.classList.add("filtered");
        renderTasks();
    })
});

document.getElementById("clear-filter-btn").addEventListener("click", function(){
    activeFilter.categoria = null;
    activeFilter.prioridade = null;
    priorityBtn.classList.remove("filtered");
    categoryBtn.classList.remove("filtered");

    renderTasks();
});