const formList = document.querySelector("#task-form")
const inputLine = document.querySelector("#task")
const listItem = document.querySelector(".collection")//ul
const clearList = document.querySelector(".clear-task")
const serachItem = document.querySelector(".search-field ")

function loadEventListener(){

    formList.addEventListener("submit",addTask)

    clearList.addEventListener("click",clearTask)

    listItem.addEventListener("click", removeTask)
    
    document.addEventListener("DOMContentLoaded",ready)

    serachItem.addEventListener("keyup", searchList)

}

loadEventListener()

function ready(){

    if(localStorage.getItem("tasks") === null){
        tasks = []
    }
    else{
        tasks = JSON.parse(localStorage.getItem("tasks"))
        tasks.forEach(function(element){
            const list = document.createElement("li")
            list.className = "collection-item"
            list.innerText = element
            const link = document.createElement("a")
            link.className = "delete-item secondary-content"
            link.href = "#"
            link.id = "test"
            link.title = "im Link"
            link.innerHTML = `<i class="fa fa-remove">X</i>`
            list.appendChild(link)
            listItem.appendChild(list)
        })
    }

}

function addTask(e){
    e.preventDefault();
    if(inputLine.value === ""){
        alert("please fill the form")
    }
    else{
        const list = document.createElement("li")
        list.className = "collection-item"
        list.innerText = inputLine.value
        const link = document.createElement("a")
        link.className = "delete-item secondary-content"
        link.href = "#"
        link.id = "test"
        link.title = "im Link"
        link.innerHTML = `<i class="fa fa-remove">X</i>`
        list.appendChild(link)

        listItem.appendChild(list)

        // store in LS
        storeTaskLocalStorage(inputLine.value)

        inputLine.value = ""


    }
    
}

function removeTask(e){
    // if(e.target.parentElement.className === "delete-item secondary-content"){
    //     if(confirm("are sure to delete this list item")){
    //         e.target.parentElement.parentElement.remove()
    //     }
    // }
    if(e.target.parentElement.classList.contains("delete-item")){
        if(confirm("are sure to delete this list item")){
            e.target.parentElement.parentElement.remove()
        }
    }
}

function searchList(e) {
    const text = e.target.value.toLowerCase();

    listItem.forEach(function(task) {
        const item = task.firstChild.textContent;

        if (item.toLowerCase().indexOf(text) != -1) {
            task.style.display = "block";
        } else {
            task.style.display = "none";
        }
    });
}

function storeTaskLocalStorage(task){
    let tasks = []
    if(localStorage.getItem("tasks") === null){
        tasks = []
        tasks.push(task)
        localStorage.setItem("tasks", JSON.stringify(tasks))
        console.log("step 1")
    }
    else{
        tasks = JSON.parse(localStorage.getItem("tasks"))
        tasks.push(task)
        localStorage.setItem("tasks", JSON.stringify(tasks))
        console.log("step 2")
    }
    
}

function clearTask(){
    // listItem.innerHTML = null
    // listItem.innerHTML = ""
    
    const li = document.querySelectorAll("li")
    li.forEach(function(clr){
        clr.remove()
    })

    clearFromLocalStorage();
}

function clearFromLocalStorage(){
    localStorage.clear()
}



