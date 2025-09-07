

    const inputs= document.getElementById("user_inputs");
    const content= document.getElementById("text_content");
    const allimages = document.querySelectorAll(".allbackimage img");
    const deletbtn = document.getElementById("delete");
    const refreshbtn = document.getElementById("refresh");
    const showElement = document.getElementById("showelement"); 
    const allbackimage = document.querySelectorAll(".text_images")
    const likebutton = document.getElementById("like");
    const comment_button = document.getElementById("comment");
    const shar_button = document.getElementById("Share");

    let postData = [];
    let userId = 0;
    let date = new Date();
    let dateTime = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
    let selectBackgroundImage = "";

    allbackimage.forEach(img =>{
    img.addEventListener("click" ,() => {
        content.style.backgroundImage = `url(${img.src})`
        
    content.style.color = "black"
    selectBackgroundImage = img.src;
    console.log(selectBackgroundImage);

    })
    })


    deletbtn.addEventListener("click",() =>{
    content.style.backgroundImage = "";
    selectBackgroundImage = "";
    })
    refreshbtn.addEventListener("click", () =>{
    content.style.backgroundImage = "";
    content.value = "";
    inputs.value = "";
    
    })


    function Post_create() {

        let  userdata = {
        id: userId++,
        userimage: "/assets/boy.png",
        currenttime: dateTime,
        User: inputs.value || "Anonymous",
        text: content.value,
    bgImage: selectBackgroundImage,
    coment_section:[

    ]
    
    }
    if (content.value !== "") {
        postData.push(userdata)
    }

    showPost();
    sent_comment();
    content.value = "";
    console.log(postData);
    
    }

    function showPost(id) {
        let html = "";
        for (let  i = 0; i < postData.length;  i++) {
        html += `
        <div class="postCreat2">
    <div class="userflex">
    <div class= "d_flex">
    <img src="${postData[i].userimage}" width="40px" alt="">
    <div>
    <h6>${postData[i].User}</h6>
    <h6>${postData[i].currenttime}</h6>
    </div>
    </div>
    <div class = "Multiplay"><span  onclick="delet(${postData[i].id})"><i class="fa-solid fa-circle-xmark"></i></span></div>
    </div>
    <hr>
    <p style="background-image: url(${postData[i].bgImage});"
            
    >${postData[i].text}</p>
    <div class = "comment_section">
    <button id="like"><i class="fa-regular fa-thumbs-up"></i>Like</button>
    <button id="comment" onclick="comment_box(${postData[i].id})"><i class="fa-solid fa-comment-dots"></i>Comment</button>
    <button id="share"><i class="fa-solid fa-share"></i></button>
    </div>
    <div id = "show_comment${postData[i].id}" class = "com_div"></div>
    </div>` 
            
    }
    showElement.innerHTML = html;
    console.log(showElement);

    }


function delet(id) {
    for (let i = 0; i < postData.length; i++) {
        if (postData[i].id === id) {
          postData.splice(i , 1)
        }
        
    }
 showPost();

}

let comeent_enable = 0;
function comment_box(id) {
    if (comeent_enable === 0) {
        comeent_enable = 1
        let show_comment = document.getElementById("show_comment"+id);
        show_comment.innerHTML = `
        <div class = "Com_content">
       <img src="./assets/boy.png" width="20px" alt="">
        <input type="text" id = "com_input${id}" placeholder="Type something">
 <img src="./assets/icons8-sent-90.png" onclick="sent_comment(${id})" class = "Send_icon" alt="">

        </div>
        `
    }
}

function sent_comment(id) {
    const comment_input = document.getElementById("com_input"+id);
    if (!comment_input || comment_input.value === "") {
        return
    }
 let new_comment = {
   
   comment_user: inputs.value || "Anonymous",   // user ka naam
    image: "/assets/boy.png",
       text: comment_input.value,
            currenttime: dateTime
  };
  comment_box();
let post = postData.find(p => p.id === id);

post.coment_section.push(new_comment);

renderpost(id)
comment_input.value = '';
console.log(post);
}
function renderpost(id) {
  let post = postData.find(p => p.id === id);
  let comment_div = document.getElementById("comment_div" + id);

  let html = "";
  for (let c of post.coment_section) {
    html += `
      <div class="single_comment">
        <img src="${c.image}" width="20px" alt="">
        <b>${c.comment_user}</b>: ${c.text}
        <span style="font-size:10px;color:gray">${c.currenttime}</span>
      </div>
    `;
}
comment_div.innerHTML = html;
// comeent_enable = 0;
}
