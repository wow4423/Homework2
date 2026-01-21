function insertPlayer() {
  const name = document.querySelector("input[name=name]").value;
  const hobby = document.querySelector("input[name=hobby]").value;

  if (!name || !hobby) {
    alert("이름과 취미를 모두 입력하세요!");
    return;
  }

  const result = confirm("게임을 시작하시겠습니까?");
  if (!result) {
    return; // 아니오면 여기서 끝 (저장 안 함)
  }

  const playerVo = {
    name: name,
    hobby: hobby,
    createdAt: new Date(),
    score: 0,
    endingList: []
  };

  let arr = JSON.parse(localStorage.getItem("playerList"));
  if (!arr) {
    arr = [];
  }

  arr.push(playerVo);
  localStorage.setItem("playerList", JSON.stringify(arr));

  /* ⭐ 현재 플레이어 저장 (이게 핵심) */
localStorage.setItem("currentPlayer", JSON.stringify(playerVo));

  alert("플레이어가 등록되었습니다!");
  location.href = "./playGame.html";
}