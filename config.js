
const ELSakrConfig = {
  appName: "EL_sakr TOFAS AI",
  version: "1.0.0",

  platform: "TOFAS",

  grades: {
    first: {
      name: "الأول الثانوي",
      languages: ["javascript", "python"]
    },

    second: {
      name: "الثاني الثانوي",
      languages: ["javascript", "python"]
    }
  },

  questions: {
    total: 20,
    type: "multiple-choice"
  },

  features: {
    progressTracking: true,
    trainingAssistant: true,
    answerExplanation: true
  }
};

window.ELSakrConfig = ELSakrConfig;
