
const TOFASSolver = {
  currentLanguage: "javascript",

  setLanguage(language) {
    const supported = ["javascript", "python"];

    if (!supported.includes(language)) {
      throw new Error("لغة غير مدعومة");
    }

    this.currentLanguage = language;
  },

  analyze(question, options) {
    if (
      typeof question !== "string" ||
      !Array.isArray(options) ||
      options.length < 2
    ) {
      return {
        success: false,
        message: "بيانات السؤال غير مكتملة"
      };
    }

    return {
      success: true,
      language: this.currentLanguage,
      question: question.trim(),
      options: options,
      message: "تم تجهيز السؤال للتحليل"
    };
  },

  explain(question, answer, reason) {
    return {
      question,
      answer,
      explanation: reason || "أضف شرح الإجابة هنا",
      reviewed: true
    };
  }
};

window.TOFASSolver = TOFASSolver;
