const container=document.querySelector("#container");
const create=document.querySelector(".create");
create.addEventListener("click",()=>{
    window.location="createpost.html";
})

async function fetchposts() {
    const loader=document.createElement("h3");
    loader.innerHTML="loading..."
    container.appendChild(loader);
    try{
        const posts=await fetch(`${url}/posts`,{
            method:"GET"
        });
        const data=await posts.json();
        console.log(data)
        if(posts.ok){
            loader.remove();
            for(let i=0;i<data.length;i++){
            //create card
            const card=document.createElement("div");
            card.classList.add("card");
            

            const h3=document.createElement("h3");
            h3.innerHTML=data[i].title;

            const p=document.createElement("p");
            p.innerHTML=data[i].body;
            const btn=document.createElement("button");
            btn.innerHTML="View-details"
            btn.classList.add("btn");
            btn.addEventListener("click",function(){
                localStorage.setItem("postId",data[i].id);
                window.location="post.html";
            })

            card.appendChild(h3);
            card.appendChild(p);
            card.appendChild(btn);
            container.appendChild(card);
            
         }
        }
        else{
            loader.remove();
            const error=document.createElement("h3");
            error.innerHTML="something went wrong!";
            container.appendChild(error);
        }
    }
    catch(err){
        console.log(err);
    }
    
}
fetchposts();