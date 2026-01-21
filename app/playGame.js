console.log("playGame.js 로드됨");

/* playGame.js
   - 씬 카드 2개 + 선택지 3개 구조
   - EP1~EP5 데이터 기반 진행
   - currentPlayer(localStorage) 기반 {name}/{hobby} 치환
*/

// =======================
// 0) DOM 참조
// =======================
const episodeTitleEl = document.querySelector("#episodeTitle");

const scene1 = document.querySelector("#scene1");
const scene2 = document.querySelector("#scene2");

const sceneText1 = document.querySelector("#sceneText1");
const sceneText2 = document.querySelector("#sceneText2");

const selectionsEl = document.querySelector("#selections");
const choiceBtns = document.querySelectorAll(".choice-btn");

// =======================
// 1) 플레이어 불러오기
// =======================
const currentPlayerRaw = localStorage.getItem("currentPlayer");
if (!currentPlayerRaw) {
  alert("플레이어 정보가 없습니다. 먼저 등록해주세요.");
  location.href = "./insertPlayer.html";
}

const currentPlayer = JSON.parse(currentPlayerRaw);
const playerName = currentPlayer.name;
const playerHobby = currentPlayer.hobby;

// 점수/엔딩리스트가 없을 수도 있으니 방어
if (typeof currentPlayer.score !== "number") currentPlayer.score = 0;
if (!Array.isArray(currentPlayer.endingList)) currentPlayer.endingList = [];

// =======================
// 2) 스토리 데이터
// =======================
const STORY = {
  1: {
    title: "EP1. 개발자 D+1",
    scenes: [
      "<b>{name}</b>은 성실히 회사를 다니다가 결혼을 위해 〈나는 SOLO: 개발자 특집〉에 출연했다.\n자기소개 시간. “취미는 {hobby}입니다!!”를 외쳤고,\n전국 {hobby} 반대파가 결집해 언론플레이를 시작했다.\n결국 {name}은 퇴사하고 개발자의 길을 걷게 되었다.",
      "KH정보교육원 첫날, 원드래곤 강사님과 강의실에 들어가다 정면충돌!\n강사님의 책과 {name}의 노트가 섞이며\n“JDBC가 섞인 연애상담서”, “IF문으로 고백하는 법” 같은 혼종이 탄생했다.\n이 상황… 당신의 선택은?"
    ],
    choices: [
      { text: "첫날부터 망했다! 얼굴 가리고 도망친다", score: 15, next: 2 },
      { text: "강사님과 함께 책을 줍고 정리한다", score: 10, ending: "E01" },
      { text: "강사님을 전방미주시로 고소한다", score: 5, ending: "E02" }
    ]
  },

  2: {
    title: "EP2. 도망친 개발자 & 비장의 코드 시험",
    scenes: [
      "도망간 {name}은 다행히 잡히지 않았다.\n원드래곤은 멀리서 “카아악—” 울부짖었지만,\n{name}은 탁월한 {hobby} 솜씨로 위기를 극복했다.\n(하늘에서 자막이 떨어진다: “취미가 생존기를 좌우합니다”)",
      "강의 시작 2개월.\n원드래곤: “이제 검증할 시간이다! 타앗!! 내 비장의 코드 문제를 풀 자 누구인가!”\n근데 칠판이 아니라… 원드래곤의 이마에 코드가 떠 있다.\n(이마 IDE, 실시간 에러 표시)\n당신의 선택은?"
    ],
    choices: [
      { text: "“제가 풀겠습니다!”라며 앞으로 나간다", score: 10, ending: "E04" },
      { text: "“그 문제엔 허점이 있어요”라고 지적한다", score: 15, next: 3 },
      { text: "조용히 있는다. 누가 하겠지", score: 5, ending: "E05" }
    ]
  },

  3: {
    title: "EP3. 원드래곤 본색 & 즉석 전투",
    scenes: [
      "원드래곤: “{name}…! 제법이군. 이걸 간파하다니!”\n그는 본색을 드러내며 키보드를 꺼내 들고 달려든다.\n키보드에서 “타닥타닥”이 아니라 “콰쾅콰쾅” 소리가 난다. (물리 키보드)",
      "일촉즉발!\n{name}은 갑자기 {hobby}를 하기 시작했다.\n원드래곤: “뭐… 뭐지? 저건… 취미의 패링??”\n이제 당신의 선택은?"
    ],
    choices: [
      { text: "연속공격이 유효! {hobby} 연타!", score: 5, ending: "E06" },
      { text: "주머니의 두쫀쿠를 던진다", score: 10, ending: "E07" },
      { text: "“제가 참한 여성분을 아는데요” 소개팅 패치", score: 15, next: 4 }
    ]
  },

  4: {
    title: "EP4. 전 여친 난입 & 교회화 테러",
    scenes: [
      "{name}씨… 제가 잠깐 정신줄을 놨던 것 같네요.\n원드래곤은 차분한 톤으로 핸드폰을 내민다.\n“그분 전화번호를… 주시죠.”\n(닉네임: “원드래곤(진심)”)",
      "그때 문이 박살나며 전 여자친구 난입!\n“나를 잊은 거니!!! 이곳을 교회로 만들어버리겠어!!!”\n컴퓨터를 십자가로 박살내기 시작한다.\n{name}의 선택은?"
    ],
    choices: [
      { text: "몰래 짠 미완성 전투 프로그램을 실행한다", score: 10, ending: "E10" },
      { text: "진정하세요! 두쫀쿠 드세요!", score: 15, next: 5 },
      { text: "가방의 호신용 스프레이로 제압한다", score: 5, ending: "E09" }
    ]
  },

  5: {
    title: "EP5. 두쫀쿠 각성 & 최종 선택",
    scenes: [
      "“두쫀쿠…?”\n{name}이 내민 두쫀쿠 소리에 전 여자친구의 눈이 뒤집힌다.\n두쫀쿠를 삽시간에 먹어치운다.",
      "전 여자친구: “맛… 미!!!”\n눈에서 고출력 레이저빔이 쏟아진다.\n학원이 무너질 위기!\n{name}의 최종 선택은?"
    ],
    choices: [
      { text: "마지막 두쫀쿠를 입으로 던진다", score: 5, ending: "E11" },
      { text: "마지막 코드를 완성하고 실행한다", score: 15, ending: "E13" },
      { text: "빛에 이끌려 진심 {hobby}를 한다", score: 10, ending: "E12" }
    ]
  }
};

// 엔딩 데이터(ending.html에서 사용할 수도 있고, 여기서 간단히 안내만 할 수도 있음)
const ENDINGS = {
  E01: { title: "원드래곤 사모님 엔딩", text: "원드래곤은 {name}의 손등에서 개발자의 광채를 보았다… (이하 생략)", isFinal: false },
  E02: { title: "김앤장 풀스택 엔딩", text: "{name}은 김앤장 변호사 + 전직 QA + 전직 PM에게 둘러싸여… (이하 생략)", isFinal: false },
  E04: { title: "시력저하 이슈..", text: "{name}은 오타를 못 봤고… “D가 아니라 O였다고…?”", isFinal: false },
  E05: { title: "아오 화나", text: "다른 수강생이 문제를 풀고 {hobby}까지 해서… 질투형 런타임 에러 발생!", isFinal: false },
  E06: { title: "두번은 안당해", text: "원드래곤: “반복문… 시작.” 무한공격에 리타이어!", isFinal: false },
  E07: { title: "이 귀한걸?", text: "두쫀쿠 뇌물로 김영란법 위반… 강제 퇴장!", isFinal: false },
  E09: { title: "급할땐 꼭 없어", text: "호신용 스프레이 대신 메이크업 픽서… 전원 굳음!", isFinal: false },
  E10: { title: "미완성 코드의 배신", text: "전투 로봇이 {hobby}를 학습하고 자폭…", isFinal: false },
  E11: { title: "두쫀쿠 기업의 탄생", text: "두쫀쿠로 개과천선… {name}은 홍보이사 취임!", isFinal: true },
  E12: { title: "천상의 {hobby} 듀오", text: "{name}과 전 여친이 {hobby} 듀오로 세계 투어…", isFinal: true },
  E13: { title: "개발황제의 탄생", text: "“시공조아!!!” 디지털 월드로 워프… TRUE END!", isFinal: true }
};

// =======================
// 3) 상태 & 초기 로딩
// =======================
let currentEpisode = 1;

init();

function init() {
  // 여기서 이어하기를 만들고 싶으면 localStorage에 currentEpisode 저장해도 됨
  loadEpisode(currentEpisode);

  // 이벤트 연결
  scene1.addEventListener("click", onClickScene1);
  scene2.addEventListener("click", onClickScene2);

  choiceBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      const idx = Number(btn.dataset.choice);
      handleChoice(idx);
    });
  });
}

function loadEpisode(epNum) {
  const ep = STORY[epNum];
  if (!ep) {
    alert("에피소드 데이터가 없습니다.");
    return;
  }

  episodeTitleEl.innerText = ep.title;

  sceneText1.innerText = replaceVars(ep.scenes[0]);
  sceneText2.innerText = replaceVars(ep.scenes[1]);

  // 씬/선택지 UI 초기화
  resetUI();
}

function resetUI() {
  // SCENE 1: 보이지만 블러
  scene1.classList.remove("active");
  scene1.classList.add("blur");
  scene1.classList.remove("hidden");

  // SCENE 2: 숨김 + 블러
  scene2.classList.remove("active");
  scene2.classList.add("blur");
  scene2.classList.add("hidden");

  // 선택지 숨김
  selectionsEl.classList.add("hidden");

  setChoiceTexts();
}

function setChoiceTexts() {
  const ep = STORY[currentEpisode];
  const choices = ep.choices;

  choiceBtns.forEach((btn, i) => {
    const text = replaceVars(choices[i].text);
    btn.innerText = `[${i + 1}] ${text}`;
  });
}

// =======================
// 4) 씬 클릭 이벤트
// =======================
function onClickScene1() {
  if (scene1.classList.contains("active")) return;

  scene1.classList.remove("blur");
  scene1.classList.add("active");

  // 씬2 등장 (블러 상태 유지)
  scene2.classList.remove("hidden");
}

function onClickScene2() {
  if (scene2.classList.contains("active")) return;

  scene2.classList.remove("blur");
  scene2.classList.add("active");

  // 선택지 등장
  selectionsEl.classList.remove("hidden");
}

// =======================
// 5) 선택 처리(점수 누적 / 다음 EP or 엔딩)
// =======================
function handleChoice(choiceIndex) {
  const ep = STORY[currentEpisode];
  const choice = ep.choices[choiceIndex];

  // 점수 누적
  currentPlayer.score += Number(choice.score);

  // 엔딩 기록(도감 느낌)
  if (choice.ending) {
    currentPlayer.endingList.push(choice.ending);
  }

  // 현재 플레이어 저장
  localStorage.setItem("currentPlayer", JSON.stringify(currentPlayer));

  // 엔딩이면 ending.html로 이동
  if (choice.ending) {
    // 랭킹에 박제할 “run 기록”을 저장하고 싶다면 여기서 runs에도 push하면 됨(다음 단계)
    location.href = `./ending.html?endingId=${choice.ending}`;
    return;
  }

  // 다음 에피소드 진행
  if (choice.next) {
    currentEpisode = Number(choice.next);
    loadEpisode(currentEpisode);
    return;
  }
}

// =======================
// 6) 변수 치환
// =======================
function replaceVars(text) {
  return text
    .replaceAll("{name}", playerName)
    .replaceAll("{hobby}", playerHobby);
}
