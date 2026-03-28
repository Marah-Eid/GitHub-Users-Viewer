let container = document.getElementById("container");

fetch("https://api.github.com/users")
  .then(function(res) {
    return res.json();
  })
  .then(function(data) {

    let users = data.slice(0, 10);

    for (let i = 0; i < users.length; i++) {

      let user = users[i];

      let card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${user.avatar_url}">
        <p>${user.login}</p>
        <a href="${user.html_url}" target="_blank">View Profile</a>
      `;

      container.appendChild(card);
    }

  })
  .catch(function(err) {
    console.log(err);
  });