let box = document.querySelector(".Calculate")
let input = document.querySelector(".text")
let start = document.querySelector("#salam")
let dogrula = document.querySelector("#Dogrula")
let general_btn = document.querySelector(".calculet-input")
let score = document.querySelector(".value")
let cliksound = document.querySelector("#sound")
let timer = document.querySelector(".timer")

start.addEventListener("click" , startGame)

function startGame() {
    count=0
    count++
if(count===1){
let i = 60

setInterval(() => {
if(i===0){
    count=0
    return
}
console.log(i--);
timer.textContent=i  

}, 1000);
}
    generateQuestion()
    document.querySelector(".btn-outline-secondary").setAttribute("id", "btn");
}


function generateQuestion(){
    

let array = ['+','-','*','/']
let result = ''

array = array[(Math.floor(Math.random()*4))] 



if(array=="+"){
let numb2 = (Math.floor(Math.random()*100))
let numb3 = (Math.floor(Math.random()*100))

result+=numb2
result+=array
result+=numb3

box.textContent=result 

}
if(array=="/"){

let numb2 = (Math.floor(Math.random()*100))
let numb3 = (Math.floor(Math.random()*numb2))

if(numb2%numb3=="0"){
result+=numb2
result+=array
result+=numb3
box.textContent=result  
}
}

if(array=="-"){
let numb2 = (Math.floor(Math.random()*100))
let numb3 = (Math.floor(Math.random()*numb2))

if(numb2>numb3){
result+=numb2
result+=array
result+=numb3
box.textContent=result
}
}

if(array=="*"){
let numb2 = (Math.floor(Math.random()*20))
let numb3 = (Math.floor(Math.random()*numb2))

result+=numb2
result+=array
result+=numb3
box.textContent=result 
}
}
general_btn.addEventListener("click" , reNewQuestion)



function reNewQuestion(e){
    if(e.target.parentElement.id === "btn" || e.target.id === "btn") {
         generateQuestion();
         input.value=""
    }
      e.preventDefault();
}

let scr = 0

dogrula.addEventListener("click" , ()=>{
let answer = input.value;

let result = eval(box.textContent)
scr = scr+1

if(result==answer){
score.textContent=scr
input.value=""
generateQuestion()
cliksound.play()
}
})

