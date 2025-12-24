const container=document.querySelector("#container")
async function postid() {
    const loader=document.createElement("h3");
    loader.innerHTML="loading...";
    container.appendChild(loader);
    try{
        const postId=localStorage.getItem("postId");
        if(postId){
            const posts=await fetch(`${url}/posts/${postId}`,{
            method:"GET"
        });
        const data=await posts.json();
        loader.remove();
         const card=document.createElement("div");
            card.classList.add("card");
            

            const h3=document.createElement("h3");
            h3.innerHTML=data.title;

            const p=document.createElement("p");
            p.innerHTML=data.body;
            const btn=document.createElement("small");
            btn.innerHTML=`Post ID: ${data.id}`;
            card.appendChild(btn);
            card.appendChild(h3);
            card.appendChild(p);
            container.appendChild(card);
            const btns=document.createElement("button");
            btns.innerHTML="Home-Page"
            btns.classList.add("create");
            container.appendChild(btns);
            btns.addEventListener("click",()=>{
                window.location="index.html";
            })

        }
    }
    catch(err){
        console.log(err)
    }
}
postid();