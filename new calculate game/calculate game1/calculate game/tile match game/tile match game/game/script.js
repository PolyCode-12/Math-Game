let bir = document.querySelector("#bir");
let iki = document.querySelector(".iki")
let uc = document.querySelector(".uc")
let gamesBox = document.querySelector(".games-box")
let box = document.querySelector(".box")
let box2 =document.querySelector(".box-2")
let box3 = document.querySelector("box-3")

gamesBox.addEventListener("click" , (e)=>{
if(e.target.className==="games-box"){
    return;
}
})
let count = 0
gamesBox.addEventListener("click" , (e)=>{
    
    
    if(e.target.className==="box"){
        bir.style='display:block';
        console.log(count++);
        
        
    }
    if(e.target.className==="box-2"){
        iki.style='display:block'
        console.log(count = count+1);
        
    }
    if(e.target.className==="box-3"){
        uc.style='display:block';
    }
    if(e.target.className==="box-2"){
        iki.style='display:block'
    }
    if(count===2){
        console.log(count);
        
         if(bir.src===iki.src){
setTimeout(() => {
        bir.remove()
        iki.remove()
}, 1000);
    }   
    }
})