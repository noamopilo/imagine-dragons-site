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

const tracks = [
  "https://open.spotify.com/embed/track/0CcQNd8CINkwQfe1RDtGV6",
  "https://open.spotify.com/embed/track/3LlAyCYU26dvFZBDUIMb7a",
  "https://open.spotify.com/embed/track/0tKcYR2II1VCQWT79i5NrW",
  "https://open.spotify.com/embed/track/4G8gkOterJn0Ywt6uhqbhp",
  "https://open.spotify.com/embed/track/3CIyK1V4JEJkg02E4EJnDl",
  "https://open.spotify.com/embed/track/0HqZX76SFLDz2aW8aiqi7G",
  "https://open.spotify.com/embed/track/6Qn5zhYkTa37e91HC1D7lb",
  "https://open.spotify.com/embed/track/2FY7b99s15jUprqC0M5NCT",
  "https://open.spotify.com/embed/track/2RSHsoi04658QL5xgQVov3",
  "https://open.spotify.com/embed/track/4dASQiO1Eoo3RJvt74FtXB",
  "https://open.spotify.com/embed/track/213x4gsFDm04hSqIUkg88w",
  "https://open.spotify.com/embed/track/6BtmXhTJMM9sBTHeYYASGz",
  "https://open.spotify.com/embed/track/1lgN0A2Vki2FTON5PYq42m",
  "https://open.spotify.com/embed/track/0kHyKhJMukHEPfeh8s7rdM",
  "https://open.spotify.com/embed/track/0FQA22KGLQdDesHAJtrEEE",
  "https://open.spotify.com/embed/track/1RZUlzNWbvCBeoSkapPgVR",
  "https://open.spotify.com/embed/track/7sA2SKTo1QbTSSYn5YvJC4",
  "https://open.spotify.com/embed/track/2d1MywHy6FwKdzxFuSJnwl",
  "https://open.spotify.com/embed/track/31VOknKjFrEX47bZXzqcoF",
  "https://open.spotify.com/embed/track/1D5qqmZ0pbOPQItKRLSZNe",
  "https://open.spotify.com/embed/track/6Tvzf3VEi16JMhAgOwdt2y",
  "https://open.spotify.com/embed/track/1y3bE5i57eUm3hfLAc7h08",
  "https://open.spotify.com/embed/track/2bzitsPcImYC6DZWvvLCQi",
  "https://open.spotify.com/embed/track/4Ly9f69aJKe3nFUTKtFd0C",
  "https://open.spotify.com/embed/track/6NaBDHz9C7Uz9Z9CwLXQin",
  "https://open.spotify.com/embed/track/3zT2616WcD9Df5m21OsCX0",
  "https://open.spotify.com/embed/track/4uyDe8SeM0Nsgzp9KMtXWn",
  "https://open.spotify.com/embed/track/4o120XeV8els1S5bu7mzBX",
  "https://open.spotify.com/embed/track/25DpvTS4zsmLiVLx8Zv3N0",
  "https://open.spotify.com/embed/track/0mHmIiOqGhAttmJALd2MuW",
  "https://open.spotify.com/embed/track/28heol5hhOGj6KYbJrRteJ",
  "https://open.spotify.com/embed/track/4uGY9CqDtGtaTTLg1cgsWD",
  "https://open.spotify.com/embed/track/1VMBapbhHidf6ALFszT7w1",
  "https://open.spotify.com/embed/track/5O56ufyjJMPqxMYY2Pgp1g",
  "https://open.spotify.com/embed/track/64ETHwzBLaBTGuKY55K1Kc",
  "https://open.spotify.com/embed/track/6GMSspMV5sXsgv1Ish3lGC",
  "https://open.spotify.com/embed/track/1L72TtP33jergzFvFGWUFK",
  "https://open.spotify.com/embed/track/2nkoWsTZa8LKPNGdjI5uxj",
  "https://open.spotify.com/embed/track/1r6MwKjk4B74LJtrMzx2kY",
  "https://open.spotify.com/embed/track/4n7nwDqrdx3qmJvEACOMrN",
  "https://open.spotify.com/embed/track/1dekgAFF9uTCqLsklDaCWb",
  "https://open.spotify.com/embed/track/0FfX0nofboxZjP0diT1eFv",
  "https://open.spotify.com/embed/track/6xSIsFET1hxpaYFQuHux4P",
  "https://open.spotify.com/embed/track/3VBzzAsgW0DffLYZX9IqVa",
  "https://open.spotify.com/embed/track/2ThaHV10xrAcL2WfqXyLnp",
  "https://open.spotify.com/embed/track/2x2SotEkKozaFh6H1aVnOZ",
  "https://open.spotify.com/embed/track/6BOgN046AFobs2sZV7YlRy",
  "https://open.spotify.com/embed/track/5REMa10O4aA2mLtYyflWxs",
  "https://open.spotify.com/embed/track/0YbFEoJi7Esa7lhIrEpBjl",
  "https://open.spotify.com/embed/track/2PMCXTMRX3DWJ008XJmgeM",
  "https://open.spotify.com/embed/track/3Agiwcd2KjBOG2MkckhC3i",
  "https://open.spotify.com/embed/track/6KmrCHbuNOsdoeDOpwetr7",
  "https://open.spotify.com/embed/track/3qgrfo8pDdZPxxKaZFqmLR",
  "https://open.spotify.com/embed/track/4xzZikEt8mwemVk9JxnqSQ",
  "https://open.spotify.com/embed/track/1bUxhowmWOZbM79wBQE5tz",
  "https://open.spotify.com/embed/track/1uRBbjQ3uNFXCncWyNomHf",
  "https://open.spotify.com/embed/track/5d41vXH0zvpwUrHrmqKqDc",
];

document.getElementById("randomSong").addEventListener("click", () => {
  embed.src = tracks[Math.floor(Math.random() * tracks.length)];
  dialog.showModal();
});
