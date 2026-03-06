const socket = io("http://localhost:5000");

function createPost() {

let text = document.getElementById("postText").value;

fetch("http://localhost:5000/posts",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({content:text})
})

.then(res=>res.json())
.then(data=>{
console.log(data)
})

}

socket.on("likeUpdate",(data)=>{
console.log("Like Updated",data)
})

socket.on("commentUpdate",(data)=>{
console.log("New Comment",data)
})