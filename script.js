document.querySelectorAll(".album-carousel").forEach((carousel) => {
  const albumScroll = carousel.querySelector(".album-scroll");
  const previousAlbum = carousel.querySelector("button:first-child");
  const nextAlbum = carousel.querySelector("button:last-child");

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

  let wheelLocked = false;

  albumScroll.addEventListener(
    "wheel",
    (event) => {
      const delta = event.deltaX != 0 ? event.deltaX : event.deltaY;

      if (delta === 0) return;
      event.preventDefault();
      if (wheelLocked) return;

      wheelLocked = true;
      scrollAlbums(delta > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLocked = false;
      }, 300);
    },
    { passive: false },
  );
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".section").forEach((element) => {
  observer.observe(element);
});

const dialog = document.getElementById("albumDialog");
const embed = document.getElementById("albumEmbed");

document.querySelectorAll(".album").forEach((album) => {
  album.addEventListener("click", () => {
    embed.src = album.dataset.spotify;
    dialog.showModal();
  });
});

document.getElementById("closeDialog").addEventListener("click", () => {
  dialog.close();
  embed.src = "";
});
