const asideTag = document.querySelector("#menu-bar");

asideTag.addEventListener("mouseenter", function () {
  asideTag.classList.add("active");
});

asideTag.addEventListener("mouseleave", function () {
  asideTag.classList.remove("active");
});