let input=document.querySelector(".search-box input")
let btn=document.querySelector(".btn button")
let images=document.querySelector(".images")
let load=document.querySelector("#load")




const  accesskey="WLyBqRqRdTlgoTHH4Cg0c5oZFJdenkN6QZatNlHKhKo"
let page=1;
let keyword=""

function download(imgurl){
    fetch(imgurl).then(res=>res.blob()).then(file=>{
     let a=document.createElement("a")
     a.href=URL.createObjectURL(file)
     a.download=new Date().getTime()
     a.click()
    }).catch(()=>alert("failed to download"))
}



async function getResponse(){

    keyword=input.value
let url=`https://api.unsplash.com/search/collections?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;

let response=await fetch(url);
let data= await response.json()
console.log(data)


let result=data.results;
console.log(result)

if(page==1){
   images.innerHTML=""
   
}
load.style.display="block"

result.map((result)=>{
let  li=document.createElement("li")
li.classList.add("image")
let html=`<img  class="photo" src="${result.preview_photos[0].urls.small}" alt="img">
            <div class="details">
                <div class="user">
                    <img class="svgg" src="camera.svg" alt="img">
                    <span>${result.title}</span>
                </div>
                <div class="download" onclick=download('${result.preview_photos[0].urls.small}')>
                    <img src="download.svg" alt="">
                </div>
            </div>`

            li.innerHTML=html
            images.appendChild(li);
})
}
input.addEventListener("keyup",(e)=>{
    page=1;
   if(e.key=="Enter"){
    getResponse()}
}) 

btn.addEventListener("click",()=>{
    page=1
    getResponse()
})
load.addEventListener("click" ,()=>{
    page++;
    getResponse()
})

