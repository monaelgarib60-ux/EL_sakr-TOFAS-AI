
const startBtn = document.getElementById("startBtn");
const statusText = document.getElementById("status");

const studentCode = document.getElementById("studentCode");
const password = document.getElementById("password");
const grade = document.getElementById("grade");
const language = document.getElementById("language");

function setStatus(message) {
  statusText.textContent = message;
}

function renderQuestions() {
  const container = document.getElementById("questions");

  container.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    const item = document.createElement("div");

    item.className = "question";
    item.textContent = `سؤال ${i}`;

    container.appendChild(item);
  }

  ProgressTracker.render();
}

startBtn.addEventListener("click", async () => {
  const code = studentCode.value.trim();
  const pass = password.value;

  if (!code || !pass) {
    setStatus("من فضلك أدخل بيانات الطالب");
    return;
  }

  TOFASSolver.setLanguage(language.value);

  setStatus(
    `تم تجهيز الإعدادات: ${
      grade.value === "first" ? "أولى ثانوي" : "تانية ثانوي"
    } - ${language.value}`
  );

  password.value = "";
});

renderQuestions();
