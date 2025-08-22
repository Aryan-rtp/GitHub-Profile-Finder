
    let search = document.querySelector(".search-input");
    let submit = document.querySelector(".search-btn");
    let details = document.querySelector(".details");

    function fetchUserProfile(username) {
      return fetch(`https://api.github.com/users/${username}`)
        .then((res) => res.json());
    }

    function showData(data) {
      if (data.message === "Not Found") {
        details.innerHTML = `<p class="text-red-400 font-semibold">❌ User not found</p>`;
        return;
      }

      let card = `
        <div class="flex items-center gap-6">
          <img src="${data.avatar_url}" alt="Profile Picture" class="w-24 h-24 rounded-full border-4 border-cyan-400">
          <div class="text-left">
            <h2 class="text-xl font-bold text-white">${data.name || "No Name Available"}</h2>
            <p class="text-gray-300 text-sm">${data.bio || "No Bio Available"}</p>
            <p class="mt-2 text-sm">👥 Followers: <span class="text-cyan-400">${data.followers}</span> | Following: <span class="text-cyan-400">${data.following}</span></p>
            <p class="text-sm">📂 Public Repos: <span class="text-cyan-400">${data.public_repos}</span></p>
            <a href="${data.html_url}" target="_blank" class="inline-block mt-3 px-4 py-2 bg-cyan-500 rounded-lg text-white hover:bg-cyan-600 transition">🔗 View Profile</a>
          </div>
        </div>
      `;

      details.innerHTML = card;
    }

    submit.addEventListener("click", function (event) {
      event.preventDefault();
      let username = search.value.trim();

      if (username === "") {
        details.innerHTML = `<p class="text-yellow-400">⚠️ Please enter a username</p>`;
        return;
      }

      fetchUserProfile(username).then((data) => {
        showData(data);
      });
    });
  