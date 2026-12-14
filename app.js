
const startBtn = document.getElementById("startBtn");
const statusText = document.getElementById("status");

const studentCode = document.getElementById("studentCode");
const password = document.getElementById("password");
const grade = document.getElementById("grade");
const language = document.getElementById("language");

function setStatus(message) {
  statusText.textContent = message;
}

function initializeQuestions() {
  const questionsBox = document.getElementById("questions");

  if (!questionsBox) return;

  questionsBox.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    const item = document.createElement("div");

    item.className = "question";
    item.textContent = `سؤال ${i}`;

    questionsBox.appendChild(item);
  }

  ProgressTracker.update();
}

startBtn.addEventListener("click", async () => {
  const code = studentCode.value.trim();
  const pass = password.value;

  if (!code || !pass) {
    setStatus("من فضلك أدخل بيانات الطالب");
    return;
  }

  startBtn.disabled = true;
  setStatus("جارٍ تجهيز إعدادات المشروع...");

  try {
    TOFASSolver.setLanguage(language.value);

    const result = await TOFASLogin.connect(code, pass);

    setStatus(result.message);

  } catch (error) {
    setStatus("حدث خطأ أثناء تجهيز الاتصال");
  } finally {
    password.value = "";
    startBtn.disabled = false;
  }
});

initializeQuestions();
