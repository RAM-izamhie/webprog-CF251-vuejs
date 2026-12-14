const { createApp } = Vue;

createApp({
  data() {
    return {
      name: "Izamhie R. Bernil",
      nickname: "Iza",
      course: "BS IT",
      section: "CF251",
      aboutText:
        "BS IT student from CF251 who enjoys building clean web interfaces, exploring UI/UX designs, learning data analytics, and spending time with cats.",
      interests: [
        "Web Development",
        "UI/UX Design",
        "Data Analytics",
        "Cats",
        "K-Dramas"
      ],
      sparkles: [
        { id: 1, style: { top: "12%", left: "14%", fontSize: "16px", animationDelay: "0s" } },
        { id: 2, style: { top: "20%", left: "84%", fontSize: "19px", animationDelay: "0.5s" } },
        { id: 3, style: { top: "55%", left: "10%", fontSize: "15px", animationDelay: "1s" } },
        { id: 4, style: { top: "78%", left: "82%", fontSize: "18px", animationDelay: "0.7s" } }
      ]
    };
  }
}).mount("#profile-app");