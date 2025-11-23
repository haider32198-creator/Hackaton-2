if (localStorage.getItem("loggedIn") === "true") {
    let user = JSON.parse(localStorage.getItem("user"));
    loadFeedPage(user);
}


function showSignup() {
    document.getElementById("signupPage").classList.add("active");
    document.getElementById("loginPage").classList.remove("active");
}

function showLogin() {
    document.getElementById("loginPage").classList.add("active");
    document.getElementById("signupPage").classList.remove("active");
}

function signup() {
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPass").value;

    if (!name || !email || !pass) return alert("Fill all fields");

    let user = { name, email, pass };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");
    showLogin();
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.pass !== pass) {
        return alert("Invalid email or password");
    }

    localStorage.setItem("loggedIn", "true");
    loadFeedPage(user);
}

function logout() {
    localStorage.removeItem("loggedIn");
    location.reload();
}
window.onload = () => {
    if (localStorage.getItem("loggedIn") === "true") {
        let user = JSON.parse(localStorage.getItem("user"));
        loadFeedPage(user);
    }
};

function loadFeedPage(user) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("feedPage").classList.add("active");
    document.getElementById("welcomeUser").textContent = "Welcome, " + user.name;

    showPosts();
}


let posts = JSON.parse(localStorage.getItem("posts")) || [];

function createPost() {
    let text = document.getElementById("postText").value;
    let imgUrl = document.getElementById("postImage").value;

    if (!text) return alert("Write something!");

    let post = {
        id: Date.now(),
        text,
        imgUrl,
        likes: 0,
        liked: false,
        time: new Date().toLocaleString()
    };

    posts.unshift(post);
    savePosts();
    showPosts();

    document.getElementById("postText").value = "";
    document.getElementById("postImage").value = "";
}

function showPosts() {
    let feed = document.getElementById("feed");
    feed.innerHTML = "";

    posts.forEach(post => {
        feed.innerHTML += `
            <div class="post" id="post-${post.id}">
                <p>${post.text}</p>
                ${post.imgUrl ? `<img src="${post.imgUrl}">` : ""}

                <small>${post.time}</small>

                <div class="post-footer">
                    <span class="like-btn" onclick="toggleLike(${post.id})">
                        ❤️ ${post.likes}
                    </span>

                    <button onclick="deletePost(${post.id})">Delete</button>
                </div>
            </div>
        `;
    });
}

function toggleLike(id) {
    let post = posts.find(p => p.id === id);
    post.liked = !post.liked;
    post.likes = post.liked ? 1 : 0;

    savePosts();
    showPosts();
}

function deletePost(id) {
    if (confirm("Delete this post?")) {
        posts = posts.filter(p => p.id !== id);
        savePosts();
        showPosts();
    }
}

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}




function searchPosts() {
    let q = document.getElementById("searchInput").value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        let text = post.querySelector("p").textContent.toLowerCase();
        post.style.display = text.includes(q) ? "block" : "none";
    });
}





function sortPosts() {
    let sortType = document.getElementById("sortSelect").value;

    if (sortType === "latest") posts.sort((a, b) => b.id - a.id);
    if (sortType === "oldest") posts.sort((a, b) => a.id - b.id);
    if (sortType === "likes") posts.sort((a, b) => b.likes - a.likes);

    showPosts();
}
