const elParent = document.querySelector(".detail");
const path = new URLSearchParams(window.location.search);
let id = path.get("id");
const data = films;
let film = null;

console.log(id);

for (let i = 0; i < data.length; i++) {
  if (data[i].id == id) {
    film = data[i];
  }
}

console.log(film.poster);

elParent.innerHTML = `
    <div class="item">
      <div class="item__img-wrapper">
        <img class="item__img" src="${film.poster}" loading="lazy" />
      </div>
        <div class="overlay"></div>

        <div class="item__info">
          <span class="item__id">ID: ${film.id}</span>
          <h3 class="item__title">${film.title}</h3>
          
          <span class="item__date">${new Date(
            film.release_date
          ).getFullYear()}</span>
          <span class="genres">${film.genres}</span>
                    <p class="overview">${film.overview}</p>

          <div class="btn-group">
            <button class="glass-btn"><a href="./index.html">BACK</a></button>
            <button class="glass-btn">SAVE</button>
          </div>
        </div>
    </div>
`;
