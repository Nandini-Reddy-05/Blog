const featuredContainer = document.getElementById("featuredPosts");
const allContainer = document.getElementById("allPosts");
const addPostBtn = document.getElementById("addPost");

let posts = [];

fetch("posts.json")
    .then(res => res.json())
    .then(data => {
        const savedPosts = JSON.parse(localStorage.getItem("blogPosts"));
        posts = savedPosts || data;
        renderPosts();
    });

function savePosts() {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
}

function renderPosts() {
    featuredContainer.innerHTML = "";
    allContainer.innerHTML = "";

    posts.forEach(post => {
        const card = document.createElement("div");
        card.className = "post-card";

        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
        `;

        if (post.featured) {
            featuredContainer.appendChild(card.cloneNode(true));
        }

        allContainer.appendChild(card);
    });
}

function deletePost(id) {
    posts = posts.filter(post => post.id !== id);
    savePosts();
    renderPosts();
}

addPostBtn.addEventListener("click", () => {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const featured = document.getElementById("featured").checked;

    if (!title || !content) return alert("Fill all fields!");

    const newPost = {
        id: Date.now(),
        title,
        content,
        featured
    };

    posts.push(newPost);
    savePosts();
    renderPosts();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("featured").checked = false;
});
