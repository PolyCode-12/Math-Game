const cards = document.querySelector(".games-box");
const img = [
    "./img/r7lg_f6vb_210528.jpg" ,
    "./img/adorable-beagle-dog-studio.jpg",
    "./img/118cc81c633316f14688da16832f90b3.jpg",
]

index = [0,0,1,1,2,2];
    index.sort(() => 0.5 - Math.random());
    console.log(index);
  const imgDisplay = cards.parentElement.children[0].children
for(const items of imgDisplay){
    items.children[0].src = img[index.pop()];
}
let countClick = 0;
let firstClick = null;
let secondClick = null;
cards.addEventListener("click" , (e) => { 
    console.log(e.target.classList[0]);
    
    if(e.target.classList[0] === "card"){
        
       e.target.children[0].classList.add("img-front")
       countClick++;
       if (countClick == 1) {
        firstClick = e.target.children[0];
       }else if(countClick == 2){
        secondClick = e.target.children[0];
        if(firstClick.src === secondClick.src){
          firstClick.classList.add("display");
          secondClick.classList.add("display");
        }
        countClick = 0;
       }
    }
    setTimeout(() => {
        e.target.children[0].classList.remove("img-front")
       
    }, 1000);
    e.preventDefault();
})