
// Select Elements


const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("username");
const themeBtn = document.getElementById("themeBtn");

const loader = document.getElementById("loader");
const error = document.getElementById("error");
const errorText = document.getElementById("errorText");
const card = document.getElementById("card");
const reposContainer = document.getElementById("reposContainer");


// Theme


loadTheme();

themeBtn.addEventListener("click", toggleTheme);

function toggleTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

}

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

}


// Search


searchBtn.addEventListener("click", () => {

    const username = usernameInput.value.trim();

    if (username === "") {

        showError("Please enter a GitHub username.");

        return;

    }

    getUser(username);

});

// Search on Enter Key

usernameInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});


// Loader


function showLoader() {

    loader.style.display = "block";

    error.style.display = "none";

    card.style.display = "none";

}

function hideLoader() {

    loader.style.display = "none";

}


// Error


function showError(message) {

    hideLoader();

    card.style.display = "none";

    error.style.display = "block";

    errorText.textContent = message;

}


// Fetch GitHub User


async function getUser(username) {

    showLoader();

    try {

        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {

            throw new Error("User not found.");

        }

        const data = await response.json();

        displayUser(data);

        getRepos(username);

    }

    catch (err) {

        showError(err.message);

    }

}

// Display User Information


function displayUser(user) {

    hideLoader();

    error.style.display = "none";

    card.style.display = "block";

    document.getElementById("avatar").src =
        user.avatar_url;

    document.getElementById("name").textContent =
        user.name || "No Name";

    document.getElementById("usernameText").textContent =
        "@" + user.login;

    document.getElementById("bio").textContent =
        user.bio || "No Bio Available";

    document.getElementById("followers").textContent =
        user.followers;

    document.getElementById("following").textContent =
        user.following;

    document.getElementById("repos").textContent =
        user.public_repos;

    document.getElementById("gists").textContent =
        user.public_gists;

    document.getElementById("location").textContent =
        user.location || "Not Available";

    document.getElementById("company").textContent =
        user.company || "Not Available";

    document.getElementById("joined").textContent =
        new Date(user.created_at).toDateString();

    const website = document.getElementById("website");

    if (user.blog) {

        website.href = user.blog.startsWith("http")
            ? user.blog
            : "https://" + user.blog;

        website.textContent = user.blog;

    } else {

        website.removeAttribute("href");

        website.textContent = "No Website";

    }

    document.getElementById("profileLink").href =
        user.html_url;

    // Copy Profile URL

    document.getElementById("copyBtn").onclick = () => {

        navigator.clipboard.writeText(user.html_url);

        const btn = document.getElementById("copyBtn");

        btn.textContent = "Copied!";

        setTimeout(() => {

            btn.textContent = "Copy URL";

        }, 2000);

    };

}


// Fetch Latest Repositories

async function getRepos(username) {

    reposContainer.innerHTML = "";

    try {

        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=5`
        );

        const repos = await response.json();

        repos.forEach(repo => {

            const div = document.createElement("div");

            div.className = "repo";

            div.innerHTML = `

                <h3>${repo.name}</h3>

                <p>
                    ${repo.description || "No description available."}
                </p>

                <small>

                    <span>⭐ ${repo.stargazers_count}</span>

                    <span>🍴 ${repo.forks_count}</span>

                </small>

                <br>

                <small>

                    💻 ${repo.language || "Unknown"}

                </small>

                <br><br>

                <a href="${repo.html_url}"
                   target="_blank">

                   View Repository →

                </a>

            `;

            reposContainer.appendChild(div);

        });

    }

    catch (error) {

        reposContainer.innerHTML =
            "<p>Unable to load repositories.</p>";

    }

}


// Load Default Profile


window.onload = () => {

    getUser("octocat");

};