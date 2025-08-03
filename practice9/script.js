let cells= document.querySelectorAll(".cell");
let restart= document.querySelector("#restart");
let p1= document.querySelector(".player1");
let p2= document.querySelector(".player2");
let game= document.querySelector(".gamebox");
let alertbox= document.querySelector(".alertbox");
let present= "X";
let next= "O";
let current= "X";alertbox
cells.forEach((cell)=>{
    cell.addEventListener("click",(evt)=>{
        if(evt.target.innerText===""){
            evt.target.innerText= current;
            check();
            change();
        }
    })
})
let check= ()=>{
    let i=0;
    while(i<9){
        if((i==1 || i==4 || i==7) && cells[i].textContent!=="" && cells[i+1].textContent!==""  && cells[i-1].textContent!=="" ){
            if((cells[i].textContent===cells[i+1].textContent) && (cells[i].textContent===cells[i-1].textContent)){
                if(cells[i].innerText==="X"){
                    alertt(`${p1.textContent} WINS`);
                }
                else{
                    alertt(`${p2.textContent} WINS`);
                }
                cells[i].style.color= "yellow";
                cells[i+1].style.color= "yellow";
                cells[i-1].style.color= "yellow";
                game.style.cssText= "background-color: rgba(128, 128, 128, 0.485);"
                cells.forEach((cell)=>{
                    cell.style.pointerEvents = "none"
                })
                
            }
        }
        if((i==3 || i==4 || i==5) && cells[i].textContent!==""  && cells[i+3].textContent!==""  && cells[i-3].textContent!=="" ){
            if((cells[i].textContent===cells[i+3].textContent) && (cells[i].textContent===cells[i-3].textContent)){
               if(cells[i].innerText==="X"){
                    alertt(`${p1.textContent} WINS`);
                }
                else{
                    alertt(`${p2.textContent} WINS`);
                }
            cells[i].style.color= "yellow";
            cells[i+3].style.color= "yellow";
            cells[i-3].style.color= "yellow";
            game.style.cssText= "background-color: rgba(128, 128, 128, 0.485);"
            cells.forEach((cell)=>{
                cell.style.pointerEvents = "none"
            })
            }
        }
        
        i++;
    }
    if(cells[0].textContent!==""  && cells[4].textContent!==""  && cells[8].textContent!==""){
        if((cells[0].textContent===cells[4].textContent) && (cells[0].textContent===cells[8].textContent)){
            if(cells[0].textContent==="X"){
                    alertt(`${p1.textContent} WINS`);
                    console.log(`${p1.textContent} WINS`)
                }
                else{
                    alertt(`${p2.textContent} WINS`);
                }
        cells[0].style.color= "yellow";
        cells[4].style.color= "yellow";
        cells[8].style.color= "yellow";
        game.style.cssText= "background-color: rgba(128, 128, 128, 0.485);"
        cells.forEach((cell)=>{
            cell.style.pointerEvents = "none"
        })
        }
    }
    if(cells[2].textContent!==""  && cells[4].textContent!==""  && cells[6].textContent!==""){
        if((cells[2].textContent===cells[4].textContent) && (cells[2].textContent===cells[6].textContent)){
          if(cells[2].innerText==="X"){
                    alertt(`${p1.textContent} WINS`);
                }
                else{
                    alertt(`${p2.textContent} WINS`);
                }
        cells[2].style.color= "yellow";
        cells[4].style.color= "yellow";
        cells[6].style.color= "yellow";
        game.style.cssText= "background-color: rgba(128, 128, 128, 0.485);";
        cells.forEach((cell)=>{
            cell.style.pointerEvents = "none"
        })
        }
    }
}
function change(){
    current=(current===present)?next:present;
}
let alertt= (msg)=>{
    alertbox.textContent= msg;
    alertbox.style.display="flex";
    setTimeout(()=>{
        alertbox.style.display="none";
    },2000);
}
restart.addEventListener("click",()=>{
    cells.forEach((cell)=>{
        cell.textContent="";
    })
    current= "X";
    p1.textContent="Player 1: x"
    p2.textContent="Player 2: O"
    let x=0;
    while(x<9){
        cells[x].style.color="white";
        x++;
    }
    cells.forEach((cell)=>{
        cell.style.pointerEvents = "auto";
    })
    game.style.cssText= "background-color: none;";
})
