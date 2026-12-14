
const ProgressTracker = {
  totalQuestions: 20,
  completed: [],

  init() {
    this.completed = [];

    this.render();
  },

  markCompleted(number) {
    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > this.totalQuestions
    ) return;

    if (!this.completed.includes(number)) {
      this.completed.push(number);
    }

    this.render();
  },

  reset() {
    this.completed = [];
    this.render();
  },

  getPercentage() {
    return Math.round(
      (this.completed.length / this.totalQuestions) * 100
    );
  },

  render() {
    const counter = document.getElementById("counter");
    const fill = document.getElementById("progressFill");
    const questions = document.querySelectorAll(".question");

    if (counter) {
      counter.textContent =
        `${this.completed.length} / ${this.totalQuestions}`;
    }

    if (fill) {
      fill.style.width = `${this.getPercentage()}%`;
    }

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
