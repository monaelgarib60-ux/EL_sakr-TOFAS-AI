
const startBtn = document.getElementById("startBtn");
const statusText = document.getElementById("status");
const questionsBox = document.getElementById("questions");
const counter = document.getElementById("counter");
const progressFill = document.getElementById("progressFill");

let completedQuestions = new Set();

function createQuestions() {
  questionsBox.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    const item = document.createElement("div");

    item.className = "question";
    item.textContent = `سؤال ${i}`;

    questionsBox.appendChild(item);
  }

  updateProgress();
}

function updateProgress() {
  const total = completedQuestions.size;
  counter.textContent = `${total} / 20`;

  progressFill.style.width = `${(total / 20) * 100}%`;

  document.querySelectorAll(".question").forEach((item, index) => {
    if (completedQuestions.has(index + 1)) {
      item.classList.add("completed");
      item.textContent = `✓ سؤال ${index + 1}`;
    }
  });
}

startBtn.addEventListener("click", () => {
  const studentCode =
    document.getElementById("studentCode").value.trim();

  const password =
    document.getElementById("password").value;

  const grade =
    document.getElementById("grade").value;

  const language =
    document.getElementById("language").value;

  if (!studentCode || !password) {
    statusText.textContent =
      "من فضلك أدخل كود الطالب وكلمة المرور";

    return;
  }

  statusText.textContent =
    "تم تجهيز بيانات الإعدادات. يلزم ربط تسجيل الدخول بتكامل رسمي.";

  console.log({
    grade,
    language,
    action: "training_assistant"
  });
});

createQuestions();
