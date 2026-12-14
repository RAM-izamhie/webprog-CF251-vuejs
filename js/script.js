const { createApp } = Vue;

createApp({
  data() {
    return {
      greetingShown: false,
      sparkles: [
        { id: 1, style: { top: "10%", left: "12%", fontSize: "16px", animationDelay: "0s" } },
        { id: 2, style: { top: "18%", left: "82%", fontSize: "20px", animationDelay: "0.4s" } },
        { id: 3, style: { top: "32%", left: "24%", fontSize: "14px", animationDelay: "0.8s" } },
        { id: 4, style: { top: "45%", left: "88%", fontSize: "15px", animationDelay: "1.1s" } },
        { id: 5, style: { top: "68%", left: "14%", fontSize: "19px", animationDelay: "0.3s" } },
        { id: 6, style: { top: "76%", left: "78%", fontSize: "14px", animationDelay: "0.9s" } },
        { id: 7, style: { top: "86%", left: "35%", fontSize: "17px", animationDelay: "1.4s" } },
        { id: 8, style: { top: "24%", left: "56%", fontSize: "13px", animationDelay: "0.6s" } }
      ]
    };
  },
  methods: {
    toggleGreeting() {
      this.greetingShown = !this.greetingShown;
    }
  }
}).mount("#app");
