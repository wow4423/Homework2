// ending.js
// 엔딩 화면: URL endingId로 엔딩 찾고, currentPlayer 정보로 문장 채우기

// 1) endingId 가져오기
const params = new URLSearchParams(location.search);
const endingId = params.get("endingId");

if (!endingId) {
  alert("엔딩 정보가 없습니다.");
  location.href = "./home.html";
}

// 2) 현재 플레이어 가져오기
const currentPlayerStr = localStorage.getItem("currentPlayer");

if (!currentPlayerStr) {
  alert("플레이어 정보가 없습니다. 먼저 등록해주세요.");
  location.href = "./insertPlayer.html";
}

const currentPlayer = JSON.parse(currentPlayerStr);
const playerName = currentPlayer.name;
const playerHobby = currentPlayer.hobby;
const score = Number(currentPlayer.score || 0);

// 3) 엔딩 데이터
const ENDINGS = {
  E01: {
    title: "원드래곤 사모님 엔딩",
    img: "../static/E01.jpg",
    text:
      "원드래곤과 {name}는 책을 주울 때 눈이 마주쳤고 둘은 그렇게 불꽃튀는 사랑의 반복문에 빠지고 말았다.\n" +
      "3개월 만에 결혼. {name}은 전업주부가 되었고,\n" +
      "훗날 원드래곤의 사모님으로 추앙받게 된다."
  },
  E02: {
    title: "사형장의 이슬 엔딩",
    img: "../static/E02.jpg",
    text:
      "{name}은 원드래곤을 고소했다.\n" +
      "하지만 원드래곤은 만만한 상대가 결코 아니었다.\n" +
      "김앤장 로펌의 변호사 100인을 선임하여 나를 완전 담가버렸다.\n" +
      "{name}는 그렇게 사형장의 이슬로 사라져버렸다..."
  },
  E04: {
    title: "시력저하 이슈...",
    img: "../static/E03.jpg",
    text:
      "{name}은 오타를 못 봤다.\n" +
      "원드래곤이 다가온다...\n" +
      "“D가 아니라 O였다고…?” 이것이 당신의 마지막 한마디였다.."
  },
  E05: {
    title: "아오 화나",
    img: "../static/E04.jpg",
    text:
      "{name}은 조용히 있었다.\n" +
      "다른 수강생이 문제를 성공적으로 풀고 갑자기 승리의 세레모니로 {hobby}까지 했다.\n" +
      "질투가 나고 {name}은 홧병으로 쓰러졌다."
  },
  E06: {
    title: "두번은 안당해",
    img: "../static/E05.jpg",
    text:
      "{name}이 {hobby}를 연속 실행했지만,\n" +
      "원드래곤은 당황하지 않고 “반복문… 시작.”을 외쳤다.\n" +
      "그의 리턴되지 않은 무한공격에 리타이어."
  },
  E07: {
    title: "이 귀한걸?",
    img: "../static/E06.png",
    text:
      "두쫀쿠 투척!\n" +
      "원드래곤은 {name}을 총애했지만, 다른 수강생들이 당신을 신고했다.\n" +
      "결론: 두쫀쿠 뇌물로 김영란법 위반...나란히 원드래곤과 징역형"
  },
  E09: {
    title: "급할땐 꼭 없어",
    img: "../static/E07.jpg",
    text:
      "{name}이 꺼낸 건 호신용 스프레이가 아니라 메이크업 픽서였다.\n" +
      "전 여친은 절세미인으로 변했고 패왕색을 내뿜었다.\n" +
      "강의장 전원: “와…” 그리고 굳음."
  },
  E10: {
    title: "미완성 코드의 배신",
    img: "../static/E08.jpg",
    text:
      "미완성 전투 프로그램 실행!\n" +
      "컴퓨터가 로봇이 되었지만 전투가 아니라 {hobby}를 학습한 것이다.\n" +
      "컴퓨터는 찬란한 {hobby} 솜씨를 보여주고 자폭했다."
  },
  E11: {
    title: "두쫀쿠 대기업의 탄생",
    img: "../static/E09.jpg",
    text:
      "두쫀쿠가 전 여친을 개과천선시켰다.\n" +
      "내가 구매했던 두쫀쿠 가게는 “사람을 고치는 간식”으로 입소문 폭발.\n" +
      "{name}은 훗날 두쫀쿠 기업의 홍보이사가 되었다."
  },
  E12: {
    title: "천상의 {hobby} 듀오",
    img: "../static/E10.jpg",
    text:
      "{name}이 진심으로 {hobby}를 하자 전 여친도 따라 하기 시작했다.\n" +
      "둘의 합은 오늘 처음 맞춘 사람의 그것이 아니었다.\n" +
      "둘은 결국 그룹을 결성하여 전세계 {hobby} 투어를 다녔다."
  },
  E13: {
    title: "[진엔딩] 개발황제의 탄생",
    img: "../static/E11.jpg",
    text:
      "마지막 코드를 실행하자 컴퓨터에서 눈부신 빛이 새어 나온다!...\n" +
      "“시공조아!!!”를 외치며 컴퓨터는 디지털 월드로 향하는 게이트를 연다\n" +
      "{name}은 디지털 월드로 워프했고, 디지털 월드를 군림하는 개발황제가 되었다.\n" +
      "-END-."
  }
};

// 4) 엔딩 찾기
const ending = ENDINGS[endingId];

if (!ending) {
  alert("존재하지 않는 엔딩입니다.");
  location.href = "./home.html";
}

// 5) 화면에 넣기
const endingTitleText = document.querySelector("#endingTitleText");
const endingScoreText = document.querySelector("#endingScoreText");
const endingNarrText = document.querySelector("#endingNarrText");
const endingImage = document.querySelector("#endingImage");

endingTitleText.innerText = replacePlain(ending.title);
endingScoreText.innerText = String(score);

// 설명은 이름/취미만 강조 (줄바꿈은 CSS pre-line로 처리)
endingNarrText.innerHTML = replaceHtml(ending.text);

endingImage.style.backgroundImage = `url("${ending.img}")`;

// 6) 버튼
const goRankingBtn = document.querySelector("#goRankingBtn");

if (goRankingBtn) {
  goRankingBtn.addEventListener("click", function () {
    location.href = "./ranking.html";
  });
}

// -------------------------
// 글자 치환
// -------------------------
function replacePlain(text) {
  return text
    .replaceAll("{name}", playerName)
    .replaceAll("{hobby}", playerHobby);
}

function replaceHtml(text) {
  return text
    .replaceAll("{name}", `<span class="var-name">${playerName}</span>`)
    .replaceAll("{hobby}", `<span class="var-hobby">${playerHobby}</span>`);
}
