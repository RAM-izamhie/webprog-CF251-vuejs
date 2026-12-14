const { createApp } = Vue;

createApp({
  data() {
    return {
      images: [
        {
          id: 1,
          title: "Gym Session",
          caption: "Mirror check & workout grind",
          alt: "Izamhie gym mirror selfie",
          src: "images/gym.jpg"
        },
        {
          id: 2,
          title: "Golden Hour Sunset",
          caption: "Peaceful view & warm sky",
          alt: "Izamhie at sunset overlook",
          src: "images/sunset.jpg"
        }
      ],
      sparkles: [
        { id: 1, style: { top: "10%", left: "10%", fontSize: "16px", animationDelay: "0s" } },
        { id: 2, style: { top: "18%", left: "86%", fontSize: "20px", animationDelay: "0.4s" } },
        { id: 3, style: { top: "65%", left: "8%", fontSize: "15px", animationDelay: "0.9s" } },
        { id: 4, style: { top: "82%", left: "84%", fontSize: "18px", animationDelay: "1.2s" } }
      ]
    };
  }
}).mount("#gallery-app");
