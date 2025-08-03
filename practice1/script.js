let heading = document.querySelector("h1")
let button = document.querySelector("button");
let check=0;
button.addEventListener("click",()=>{
    if(check==0){
        heading.innerText= "Friend"
        heading.style= "color:green"
        button.textContent= "Remove"
        check=1;
    }
    else{
        heading.innerText= "Stranger"
        heading.style= "color:red"
        button.textContent= "Add friend"
        check=0;
    }
})