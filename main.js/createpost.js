
const form = document.querySelector("form");
const titleIN = form.title;
const bodyIN = form.body;
const btn=document.querySelector("button")
async function createpost(title, body) {
    try {
        btn.innerHTML="loading...."
        const posts = await fetch(`${url}/posts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                body: body
            })
        });

        const data = await posts.json();
        
        console.log("Post created:", data);
    } catch (err) {
        console.log(err);
    }
}

async function submitHandler(event) {
    event.preventDefault();

    const title = titleIN.value;
    const body = bodyIN.value;

    await createpost(title, body);
    window.location = "index.html";
}

form.addEventListener("submit", submitHandler);
