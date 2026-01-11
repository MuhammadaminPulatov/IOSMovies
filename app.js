const elList = document.querySelector(".list");

function renderFilms(data, parent) {
  parent.innerHTML = "";

  let i = 0;
  while (i < data.length) {
    parent.innerHTML += `
      <li class="item">
        <img class="item__img" src="${data[i].poster}" loading="lazy" />

        <div class="overlay"></div>

        <div class="item__info">
          <span class="item__id">ID: ${data[i].id}</span>
          <h3 class="item__title">${data[i].title}</h3>
          <span class="item__date">${new Date(
            data[i].release_date
          ).getFullYear()}</span>
          <span class="genres">${data[i].genres}</span>

          <div class="btn-group">
            <button class="glass-btn"><a href="./detail.html?id=${
              data[i].id
            }">MORE</a></button>
            <button class="glass-btn">SAVE</button>
          </div>
        </div>
      </li>
    `;
    i++;
  }
}

renderFilms(films, elList);

const btn = document.getElementById("themeBtn");
const root = document.documentElement;

btn.onclick = () => {
  const theme = root.getAttribute("data-theme");
  const next = theme === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  btn.textContent = next === "dark" ? "🌙" : "☀️";
};
