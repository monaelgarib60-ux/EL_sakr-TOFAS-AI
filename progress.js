
const ProgressTracker = {
  totalQuestions: 20,
  completed: [],

  markCompleted(questionNumber) {
    if (
      questionNumber < 1 ||
      questionNumber > this.totalQuestions
    ) {
      return;
    }

    if (!this.completed.includes(questionNumber)) {
      this.completed.push(questionNumber);
    }

    this.update();
  },

  reset() {
    this.completed = [];
    this.update();
  },

  getPercentage() {
    return Math.round(
      (this.completed.length / this.totalQuestions) * 100
    );
  },

  update() {
    const counter = document.getElementById("counter");
    const fill = document.getElementById("progressFill");
    const questions = document.querySelectorAll(".question");

    if (!counter || !fill) return;

    counter.textContent =
      `${this.completed.length} / ${this.totalQuestions}`;

    fill.style.width = `${this.getPercentage()}%`;

    questions.forEach((item, index) => {
      const number = index + 1;
      const done = this.completed.includes(number);

      item.classList.toggle("completed", done);
      item.textContent = done
        ? `✓ سؤال ${number}`
        : `سؤال ${number}`;
    });
  }
};

window.ProgressTracker = ProgressTracker;
