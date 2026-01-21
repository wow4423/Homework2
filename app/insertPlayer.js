// insertPlayer.js
// 플레이어 등록 -> localStorage 저장 -> 게임 화면으로 이동

const form = document.querySelector("#playerForm");
const nameInput = document.querySelector("#playerName");
const hobbyInput = document.querySelector("#playerHobby");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  insertPlayer();
});

function insertPlayer() {
  const name = nameInput.value.trim();
  const hobby = hobbyInput.value.trim();

  // 입력 확인
  if (name === "" || hobby === "") {
    alert("이름과 취미를 모두 입력하세요!");
    return;
  }

  // 시작 확인
  if (!confirm("게임을 시작하시겠습니까?")) {
    return;
  }

  const player = {
    name: name,
    hobby: hobby,
    score: 0,
    endingList: [],
    createdAt: new Date().toISOString()
  };

  // 기존 목록 불러오기
  let playerList = JSON.parse(localStorage.getItem("playerList"));
  if (playerList === null) {
    playerList = [];
  }

  // 저장
  playerList.push(player);
  localStorage.setItem("playerList", JSON.stringify(playerList));
  localStorage.setItem("currentPlayer", JSON.stringify(player));

  location.href = "./playGame.html";
}
