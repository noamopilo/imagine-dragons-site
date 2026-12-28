const albumScroll = document.querySelector(".album-scroll");
const previousAlbum = document.getElementById("album-prev");
const nextAlbum = document.getElementById("album-next");

function scrollAlbums(direction) {
  let album = albumScroll.querySelector(".album");
  let step = album.offsetWidth + 25;
  let max = albumScroll.scrollWidth - albumScroll.clientWidth;

  if (direction === 1 && albumScroll.scrollLeft >= max - 10) {
    albumScroll.scrollTo({ left: 0, behavior: "smooth" });
  } else if (direction === -1 && albumScroll.scrollLeft <= 10) {
    albumScroll.scrollTo({ left: max, behavior: "smooth" });
  } else {
    albumScroll.scrollBy({ left: direction * step, behavior: "smooth" });
  }
}

previousAlbum.onclick = function () {
  scrollAlbums(-1);
};

nextAlbum.onclick = function () {
  scrollAlbums(1);
};

albumScroll.onkeydown = function (event) {
  if (event.key === "ArrowLeft" || event.key == "ArrowRight") {
    event.preventDefault();
    scrollAlbums(event.key === "ArrowRight" ? 1 : -1);
  }
};
