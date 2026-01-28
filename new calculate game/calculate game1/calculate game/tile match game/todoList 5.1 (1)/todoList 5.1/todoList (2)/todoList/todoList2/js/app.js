let FORM_ADD = document.getElementById("todo-form")
let TODO_INPUT = document.getElementById("todo-input")
let UL_LIST = document.getElementsByClassName("list-group")[0]
let DELETE_All = document.getElementById("clear-todos")
const todoMesage = document.getElementsByClassName("card-header")[0]
let deleteMesage = document.getElementsByClassName("col-sm-12")[0]

document.addEventListener("DOMContentLoaded" , getTodoFromStorageLoaded);
function getTodoFromStorageLoaded(){
    let todos = JSON.parse(localStorage.getItem("todo"))
todos.forEach(value => {
    UL_INNERHTML(value)
});
}

function getToStorage(param){
    if(localStorage.getItem("todo")==null){
        let todos = [];
        todos.push(param)
        localStorage.setItem("todo" , JSON.stringify(todos))
    }
    else{
        todos = JSON.parse(localStorage.getItem("todo"))
        todos.push(param)
        localStorage.setItem("todo" , JSON.stringify(todos))
    }
        console.log(JSON.parse(localStorage.getItem("todo")));
}


FORM_ADD.addEventListener("submit" , (sbmt)=>{
    let todo = TODO_INPUT.value
if (TODO_INPUT.value.trim() ===""){
type = "danger"
content = "Bir todo daxil edin!"
}
else{
    getToStorage(TODO_INPUT.value)
    UL_INNERHTML(TODO_INPUT.value.trim())
    TODO_INPUT.value=""
    type = "success"
    content = `"${todo}" daxil edildi`
}
let Div = document.createElement("div")
Div.className = `alert alert-${type}`;
Div.textContent = content
todoMesage.appendChild(Div)

setTimeout(() =>{
    Div.remove()
},2000);

sbmt.preventDefault()
})

DELETE_All.addEventListener("click" ,() => {
localStorage.clear()
UL_LIST.innerHTML=""
let div = document.createElement("div")
div.className="alert alert-primary"
div.textContent="Butun tasklar silindi"
deleteMesage.appendChild(div)
setTimeout(()=>{
div.remove()
},1500);
})

function UL_INNERHTML(value){
    UL_LIST.innerHTML+=` <li class="list-group-item d-flex text-danger justify-content-between">
                         ${value}
                         <a href="#">
                         <i class="bi bi-file-x"></i>
                         </a>
                  </li>`
}


