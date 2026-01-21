// layout.js
// 메뉴바 펼침/접힘

const menuBar = document.querySelector("#menu-bar");

// 혹시 페이지에 메뉴바가 없는 경우도 있을 수 있어서 안전하게 처리
if (menuBar) {
  menuBar.addEventListener("mouseenter", function () {
    menuBar.classList.add("active");
  });

  menuBar.addEventListener("mouseleave", function () {
    menuBar.classList.remove("active");
  });
}
