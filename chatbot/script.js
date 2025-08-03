let textarea = document.querySelector("#textarea");
let submitButton= document.querySelector("#submit");
let form= document.querySelector("#form");
let chatbody= document.querySelector(".chat-body");
let thirddiv= document.querySelector(".third-div");
let fileinput= document.querySelector("#fileinput");
let fileupload= document.querySelector("#fileupload");
let userResponce= document.querySelector(".user-responce");
let mic= document.querySelector("#mic");
let stopp= document.querySelector("#stop");
let smile= document.querySelector(".smile");
const micIcon= mic.querySelector('i');

const apikey= 'AIzaSyBHsXEt92G7B6pbC7fSZmLGQgNglRNMpXE';
const api= `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apikey}`
let userfile= {
    data: null,
    mime_type: null,
}
let chathistory= [];
textarea.addEventListener("input", () => {
  if (textarea.value.trim().length !== 0) {
    submitButton.style.cssText = "display:block";
  } else {
    submitButton.style.cssText = "display:none";
  }
});


let createchild =(inside)=>{
    let botresponse= document.createElement("div");
    botresponse.classList.add("bot-response","bot");
    botresponse.innerHTML=inside;
    botresponse.querySelector(".bot-text").style.cssText="flex-direction:row";
    return botresponse;
}
let boterkotha =(kotha,botrs)=>{
    // let inside= `<div class="botlogo"><i class="fa-solid fa-robot"></i></div><div class="bot-text golgol">${kotha}</div>`;
    // createchild(inside);
    kotha= marked.parse(kotha);
    kotha= kotha.replace(/\*\*([^*]+)\*\*/g, '$1');
    botrs.querySelector(".bot-text").style.cssText="flex-direction:column";
    botrs.querySelector(".golgol").innerHTML=`<div class="para">${kotha}</div>`;
    chathistory.push({
                        role: "model",
                        "parts": [
                        {
                            "text": kotha,
                        }
                        ]
                    })
}
let getrequest= async(comand,botrs)=>{
     textarea.disabled =true;
        fileupload.disabled= true;
        fileinput.disabled= true;
        mic.disabled  = true;
        micIcon.disabled  = true;
        smile.disabled=true;
        document.querySelector("#smile").disabled=true;
    chathistory.push({
                        role: "user",
                        "parts": [
                        {
                            "text": comand,
                        },...(userfile.data?[{"inline_data":userfile}]:[])
                        ]
                    })
    let option ={
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            "contents":chathistory,
        })
    }
    try{
        let response= await fetch(api,option);
        if(!response.ok){
            throw new Error("Response can't fetch");
        }
        let data= await response.json();
        console.log(data.candidates[0].content.parts[0].text);
        
        boterkotha(data.candidates[0].content.parts[0].text,botrs)
    }
    catch(error){
        botrs.querySelector(".golgol").innerHTML=`<p class="para">${error}</p>`;
    }
    finally{
        textarea.disabled =false;
        fileupload.disabled= false;
        fileinput.disabled= false;
        mic.disabled  = false;
        micIcon.disabled  = false;
        document.querySelector("#smile").disabled=false;
        smile.disabled=false;
        userfile= {};
    }
}
let khela= (val,botrespons)=>{
    getrequest(val,botrespons);
}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    console.log(textarea.value); 
    let newuser= document.createElement("div");
    newuser.classList.add("user-response");
    if(textarea.value.trim().length==0){
        return;
    }
    newuser.innerText= textarea.value.trim();
    chatbody.appendChild(newuser);
    
    if(userfile.data){
        
        if(userfile.mime_type==="application/pdf"){
            let newuser= document.createElement("div");
            newuser.classList.add("user-response");
            newuser.innerText="Uploaded file";
            chatbody.appendChild(newuser);
        }
        else{
            let ima= document.createElement("img");
            ima.src=`data:${userfile.mime_type};base64,${userfile.data}`;
            // newuser.appendChild(ima);
            let newuser= document.createElement("div");
            newuser.classList.add("user-response");
            newuser.appendChild(ima);
            chatbody.appendChild(newuser);
            ima.className="image";
        }
    }
    chatbody.scrollTo({top: chatbody.scrollHeight,behavior:"smooth"});
    setTimeout(()=>{
        let inside= '<div class="botlogo"><i class="fa-solid fa-robot"></i></div><div class="bot-text golgol"><div class="gol"></div> <div class="gol"></div><div class="gol"></div></div>'
        let botrespons= createchild(inside);
        chatbody.appendChild(botrespons);
        khela(textarea.value,botrespons);
        textarea.value="";
    },500)
    submitButton.style.cssText= "display:none";
    textarea.disabled =true;
    fileupload.disabled= true;
    fileinput.disabled= true;
    document.querySelector("#smile").disabled=true;
    if(thirddiv.querySelector(".cross"))
    thirddiv.querySelector(".cross").remove();
    // recognition.stop();
    mic.style.cssText= "display:block"
    stopp.style.cssText= "display:none"
})

fileupload.addEventListener("click",()=>(fileinput.click()));
fileinput.addEventListener("change",()=>{
    let file= fileinput.files[0];
    if(!file) return;
    let render= new FileReader();
    render.onload= (e)=>{
        userfile.data= e.target.result.split(",")[1];
        userfile.mime_type= file.type;
        fileinput.value="";
        console.log(userfile);
        if(file){
            let di= document.createElement("div");
            di.className= "cross";
            di.innerText= "❌";
            form.insertAdjacentElement("afterbegin",di);
            let imageUrl = `data:${userfile.mime_type};base64,${userfile.data}`;
            
            di.style.backgroundImage = `url('${imageUrl}')`;
            di.style.backgroundSize = "cover"; 
            di.style.backgroundPosition = "center";
            di.addEventListener("click",()=>{
                thirddiv.querySelector(".cross").remove();
                userfile= {};
                fileupload.disabled= false;
                fileinput.disabled= false;
            })
        }
    }
    fileupload.disabled= true;
    fileinput.disabled= true;
    render.readAsDataURL(file);

})
  const picker = new EmojiMart.Picker({
    theme: "light",
    skinTonePosition: "none",
    previewPosition: "none",
    onClickOutside: (e)=>{
        if(e.target.id==="smile"){
            document.body.classList.toggle("khelahobe");            
        }
        else{
            document.body.classList.remove("khelahobe");
        }
    },
    onEmojiSelect: (emoji) => {
        textarea.value= textarea.value+ emoji.native;
    }
  });
  
  thirddiv.insertAdjacentElement("beforebegin",picker);



let recognition;
if ('webkitSpeechRecognition' in window) {
  recognition= new webkitSpeechRecognition();
} else {
  alert("This device doesn’t support speech recognition");
}

if (recognition) {
  recognition.continuous= false;
  recognition.interimResults= false;
  recognition.lang= 'en-US';
  
  mic.addEventListener('click', () => {
    recognition.start();
    mic.style.cssText= "display:none"
    stopp.style.cssText= "display:block"
    fileupload.disabled= true;
    fileinput.disabled= true;
    textarea.disabled=true;
    document.querySelector("#smile").disabled=true;
    smile.disabled=true;
  });
  recognition.addEventListener('result', e => {
        mic.style.cssText= "display:block"
        stopp.style.cssText= "display:none"
        fileupload.disabled= false;
        fileinput.disabled= false;
        document.querySelector("#smile").disabled=false;
        textarea.disabled=false;
        smile.disabled=false;
        const transcript = e.results[0][0].transcript.trim();
        textarea.value += transcript;
        submitButton.style.display = 'block';
  });
  
  recognition.addEventListener('end', e => {
    mic.style.cssText= "display:block"
    stopp.style.cssText= "display:none"
    fileupload.disabled= false;
    fileinput.disabled= false;
    document.querySelector("#smile").disabled=false;
    textarea.disabled=false;
    smile.disabled=false;
  });
  recognition.addEventListener('error', e => {
    mic.style.cssText= "display:block"
    stopp.style.cssText= "display:none"
    fileupload.disabled= false;
    fileinput.disabled= false;
    document.querySelector("#smile").disabled=false;
    textarea.disabled=false;
    smile.disabled=false;
    console.error('Speech Recognition Error:', e.error);
  });
}
let botcircle= document.querySelector(".botcircle");
let mainContainer= document.querySelector(".main-container");
let downlogo= document.querySelector(".down-logo");
botcircle.addEventListener("click",()=>{
    mainContainer.style.cssText= "display:flex";
    botcircle.style.cssText= "display:none";
})
downlogo.addEventListener("click",()=>{
    mainContainer.style.cssText= "display:none";
    botcircle.style.cssText= "display:flex";
})