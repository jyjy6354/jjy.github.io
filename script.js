let totalStudyTime = Number(localStorage.getItem("totalStudyTime")) || 0;

window.onload = function () {
updateProgress();
};

function makePlan() {
const language = document.getElementById("language").value;
const level = document.getElementById("level").value;
let plan = "";

if (level === "초급") {
plan = `${language} 초급 학습자에게는 매일 단어 20개 암기, 기초 문장 읽기, 듣기 10분 학습을 추천합니다.`;
} else if (level === "중급") {
plan = `${language} 중급 학습자에게는 매일 단어 30개 암기, 짧은 글 읽기, 회화 표현 20분 연습을 추천합니다.`;
} else {
plan = `${language} 고급 학습자에게는 기사 읽기, 원어민 영상 시청, 회화 30분 연습을 추천합니다.`;
}

document.getElementById("plan").innerText = plan;
}

function saveGoal() {
const goal = Number(document.getElementById("goal").value);

if (goal <= 0) {
alert("주간 목표 시간을 입력해주세요.");
return;
}

localStorage.setItem("weeklyGoal", goal);
alert("주간 목표가 저장되었습니다.");
updateProgress();
}

function recordStudy() {
const studyTime = Number(document.getElementById("studyTime").value);

if (studyTime <= 0) {
alert("공부한 시간을 입력해주세요.");
return;
}

totalStudyTime += studyTime;
localStorage.setItem("totalStudyTime", totalStudyTime);

document.getElementById("studyTime").value = "";
updateProgress();
}

function updateProgress() {
const goal = Number(localStorage.getItem("weeklyGoal")) || 0;
const percent = goal > 0 ? Math.min((totalStudyTime / goal) * 100, 100) : 0;

document.getElementById("progress").innerText =
`누적 학습 시간: ${totalStudyTime}분 / 목표: ${goal}분 / 달성률: ${percent.toFixed(1)}%`;

document.getElementById("progressBar").style.width = percent + "%";
}

function checkGoal() {
const goal = Number(localStorage.getItem("weeklyGoal")) || 0;
const message = document.getElementById("message");

if (goal === 0) {
message.innerText = "먼저 주간 목표를 설정해주세요.";
return;
}

if (totalStudyTime >= goal) {
message.innerText = "🎉 축하합니다! 이번 주 학습 목표를 달성했습니다!";
} else {
message.innerText = "💪 아직 목표를 달성하지 못했습니다. 조금만 더 공부해보세요!";
}
}
