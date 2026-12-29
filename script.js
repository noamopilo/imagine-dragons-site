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

(async () => {
  const clean = (text) =>
    text
      .replace(/\(.*?\)|\[.*?\]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const res = await fetch(
    "https://itunes.apple.com/search?entity=song&limit=200&term=Imagine+Dragons",
  );
  const data = await res.json();

  document.querySelectorAll("#songs .album").forEach((song) => {
    const title = clean(song.querySelector("h3").textContent);
    const matches = data.results
      .filter((r) => r.artistName.includes("Imagine Dragons"))
      .filter((r) => clean(r.trackName) === title)
      .sort((a, b) => a.trackName.length - b.trackName.length);
    const single = matches.find((r) => r.collectionName?.endsWith("- Single"));
    const hit = single || matches[0];

    if (hit) {
      song.querySelector("img").src = hit.artworkUrl100.replace(
        "100x100",
        "600x600",
      );
    }
  });
})();

(async () => {
  const clean = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const res = await fetch(
    "https://itunes.apple.com/search?entity=album&limit=200&term=Imagine+Dragons",
  );
  const data = await res.json();

  document.querySelectorAll("#albums .album").forEach((album) => {
    const title = album.querySelector("h3").textContent.replace("(EP) ", "");
    const matches = data.results
      .filter((r) => clean(r.collectionName).startsWith(clean(title)))
      .sort((a, b) => a.collectionName.length - b.collectionName.length);

    if (matches.length) {
      const url = matches[0].artworkUrl100.replace("100x100", "600x600");
      album.querySelector("img").src = url;
    }
  });
})();
