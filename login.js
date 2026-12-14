
const TOFASLogin = {
  status: "idle",

  async connect(studentCode, password) {
    if (!studentCode || !password) {
      return {
        success: false,
        message: "أدخل كود الطالب وكلمة المرور"
      };
    }

    this.status = "checking";

    return {
      success: false,
      status: this.status,
      message:
        "لم يتم إعداد الاتصال بعد. يلزم تكامل رسمي موثق مع منصة TOFAS."
    };
  },

  getStatus() {
    return this.status;
  }
};

window.TOFASLogin = TOFASLogin;
