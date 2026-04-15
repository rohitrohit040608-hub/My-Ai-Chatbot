let prompt=document.querySelector("#input")
let submit=document.querySelector("#submit")
let chatcontainer=document.querySelector(".chat-container")
let imagebtn=document.querySelector("#image")
let image=document.querySelector("#image img")
let imageinput=document.querySelector("#image input")



const Api_Url="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBfEQ7DBl80pZHV2vcPtHcVGA3A1SyApDw"







async function generateResponse(aiChatBox){
 
  let text=aiChatBox.querySelector("ai-chat-area")
    let RequestOption={
      method:"POST",
      headers:{"Content-Type" : "application/json"},
      body:JSON.stringify({
      "contents": [
      {
        "parts": [
          {
            "text": user.message
          },(user.file.data?[{"inline_data":user.file}]:[])
        ]
      }
    ]}
  )} 
try{
           let response= await fetch(Api_Url,RequestOption);
           let data=await response.json()
           let apiResponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim()
           console.log(apiResponse);
           text.innerHTML=apiResponse
           }
          catch(error){
            console.log(error);
          }
          finally{
             chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"})
             image.src=`image`
             image.classList.remove("choose")
             user.file={}
          }
} 
 

let user={
  message:null,
     file:{
      mine_type:null,
      data:null
     }}
      


function createChatBox(html,classes){
  let div=document.createElement("div")
  div.innerHTML=html
  div.classList.add(classes)
  return div
}

function handlechatResponse(userMessage){
  user.message=userMessage
  let html=`<img src="image/ai userr.png" alt="" id="userImage" width="10%">
             <div class="user-chat-area">
            ${user.message}

            
            ${user.file.data?`<img src="data:${user.file.mine_type};base64,${user.file.data}"
            class="chooseing"/>`:""}


            </div>`
          input.value=""
          let userChatbox=createChatBox(html,"user-chat-box")
          chatcontainer.appendChild(userChatbox)
          chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"})
           setTimeout(()=>{

           let html=`<img src="image/image.png" alt="" id="aiImage" width="13%">
            <div class="ai-chat-area">
                        </div>`
            let aiChatBox=createChatBox(html,"ai-chat-box")
            chatcontainer.appendChild(aiChatBox)
            generateResponse(aiChatBox)
           },600) 
}

input.addEventListener("keydown",(e)=>{
      if(e.key=="Enter"){
        handlechatResponse(input.value)
          }
}) 
submit.addEventListener("click",()=>{
 handlechatResponse(input.value) 
})


imageinput.addEventListener("change",()=>{
  const file=imageinput.files[0]
  if(!file) return
  let reader=new FileReader()
  reader.onload=(e)=>{
    let base64string=e.target.result.split(",")[1]

  user. file={
      mine_type:file.type,
      data:base64string
  }
   image.src=`data:${user.file.mine_type};base64,${user.file.data}`
   image.classList.add("choose")
  }

 
  reader.readAsDataURL(file)
})

imagebtn.addEventListener("click",()=>{
  imagebtn.querySelector("input").click()
})