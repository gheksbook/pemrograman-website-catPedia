/* =======================
   AUDIO
======================= */
function playCatSound(sound) {
    const audio = new Audio(sound);
    audio.currentTime = 0;
    audio.play();
}


document.addEventListener("DOMContentLoaded", function () {

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const dropdownToggle = document.querySelector(".dropdown-toggle");
  const navDropdown = document.querySelector(".nav-dropdown");

  if (!hamburger || !navLinks) return;

  // HAMBURGER TOGGLE
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    hamburger.classList.toggle("active");
  });

  // DROPDOWN MOBILE
  if (dropdownToggle && navDropdown) {
    dropdownToggle.addEventListener("click", (e) => {
      e.preventDefault();
      navDropdown.classList.toggle("active");
    });
  }

});

document.addEventListener("DOMContentLoaded", function () {
    const btnTop = document.getElementById("btnTop");
    if (!btnTop) return;

    window.addEventListener("scroll", function () {
        btnTop.classList.toggle("show", window.scrollY > 200);
    });

    btnTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});


document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.querySelector(".news-search input");
  const searchButton = document.getElementById("btnSearch");
  const newsItems = document.querySelectorAll(".news-item");

  // kalau bukan halaman berita → STOP
  if (!searchInput || !searchButton) return;

  function searchNews() {
    const keyword = searchInput.value.toLowerCase();

    newsItems.forEach(item => {
      const text = item.innerText.toLowerCase();
      item.style.display = text.includes(keyword) ? "block" : "none";
    });
  }

  searchButton.addEventListener("click", searchNews);

  searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") searchNews();
  });

});

