let feed = document.getElementById("feed");

function createPost(){

let text = document.getElementById("postInput").value;

if(text=="") return;

let post = document.createElement("div");
post.className="post";

post.innerHTML=`
<p>${text}</p>

<div class="actions">
<button onclick="likePost(this)">Like <span>0</span></button>
</div>

<div class="comment-box">
<input type="text" placeholder="Write comment">
<button onclick="addComment(this)">Comment</button>
</div>

<div class="comments"></div>
`;

feed.prepend(post);

document.getElementById("postInput").value="";
}

function likePost(btn){

let count = btn.querySelector("span");
count.innerText = parseInt(count.innerText)+1;

}

function addComment(btn){

let input = btn.previousElementSibling;
let commentText = input.value;

if(commentText=="") return;

let comments = btn.parentElement.nextElementSibling;

let p = document.createElement("p");
p.innerText = commentText;

comments.appendChild(p);

input.value="";

}