// document.addEventListener("DOMContentLoaded", function () {
//   const chatbotContainer = document.getElementById("chatbot-container");
//   const closeBtn = document.getElementById("close-btn");
//   const sendBtn = document.getElementById("send-btn");
//   const chatbotInput = document.getElementById("chatbot-input");
//   const chatbotMessages = document.getElementById("chatbot-messages");
//   const chatbotIcon = document.getElementById("chatbot-icon");

//   chatbotIcon.addEventListener("click", () => {
//     chatbotContainer.classList.remove("hidden");
//     chatbotIcon.style.display = "none";
//   });

//   closeBtn.addEventListener("click", () => {
//     chatbotContainer.classList.add("hidden");
//     chatbotIcon.style.display = "flex";
//   });

//   sendBtn.addEventListener("click", sendMessage);
//   chatbotInput.addEventListener("keypress", function (e) {
//     if (e.key === "Enter") sendMessage();
//   });

//   function sendMessage() {
//     const userMessage = chatbotInput.value.trim();
//     if (userMessage) {
//       appendMessage("user", userMessage);
//       chatbotInput.value = "";
//       getBotResponse(userMessage);
//     }
//   }

//   function appendMessage(sender, message) {
//     const messageElement = document.createElement("div");
//     messageElement.classList.add("message", sender);
//     messageElement.textContent = message;
//     chatbotMessages.appendChild(messageElement);
//     chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
//   }

//   // ✅ Embedded dataset from bangalore_aqi.csv
//   const aqiData = [
//     { area: "Jayanagar", AQI: 72, PM2_5: 34, PM10: 54, NO2: 18, SO2: 12 },
//     { area: "Whitefield", AQI: 95, PM2_5: 45, PM10: 80, NO2: 20, SO2: 15 },
//     { area: "Hebbal", AQI: 110, PM2_5: 55, PM10: 90, NO2: 25, SO2: 18 },
//     { area: "BTM Layout", AQI: 88, PM2_5: 40, PM10: 70, NO2: 22, SO2: 14 },
//     { area: "Koramangala", AQI: 105, PM2_5: 50, PM10: 85, NO2: 23, SO2: 17 }
//   ];

//   function getAQIResponse(message) {
//     const lower = message.toLowerCase();
//     for (const item of aqiData) {
//       if (lower.includes(item.area.toLowerCase())) {
//         return `AQI info for ${item.area}:
//         AQI: ${item.AQI}
//         PM2.5: ${item.PM2_5}
//         PM10: ${item.PM10}
//         NO2: ${item.NO2}
//         SO2: ${item.SO2}`;
//       }
//     }
//     return null;
//   }

//   async function getBotResponse(userMessage) {
//     const aqiReply = getAQIResponse(userMessage);
//     if (aqiReply) {
//       appendMessage("bot", aqiReply);
//       return;
//     }

//     const apiKey = "AIzaSyCfTWHs1nOU6jq6ka3yMIKWQZXEMmzoji8";
//     const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

//     try {
//       const response = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [{ parts: [{ text: userMessage }] }]
//         })
//       });

//       if (!response.ok) throw new Error(`API error: ${response.status}`);

//       const data = await response.json();
//       const botMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't understand.";
//       appendMessage("bot", botMessage);
//     } catch (error) {
//       console.error("Error fetching bot response:", error);
//       appendMessage("bot", "Sorry, something went wrong. Please try again.");
//     }
//   }
// });


document.addEventListener("DOMContentLoaded", function () {
  const chatbotContainer = document.getElementById("chatbot-container");
  const closeBtn = document.getElementById("close-btn");
  const sendBtn = document.getElementById("send-btn");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotMessages = document.getElementById("chatbot-messages");
  const chatbotIcon = document.getElementById("chatbot-icon");

  chatbotIcon.addEventListener("click", () => {
    chatbotContainer.classList.remove("hidden");
    chatbotIcon.style.display = "none";
  });

  closeBtn.addEventListener("click", () => {
    chatbotContainer.classList.add("hidden");
    chatbotIcon.style.display = "flex";
  });

  sendBtn.addEventListener("click", sendMessage);
  chatbotInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const userMessage = chatbotInput.value.trim();
    if (userMessage) {
      appendMessage("user", userMessage);
      chatbotInput.value = "";
      getBotResponse(userMessage);
    }
  }

  function appendMessage(sender, message) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", sender);
    messageElement.textContent = message;
    chatbotMessages.appendChild(messageElement);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  const aqiData = [
    { area: "Jayanagar", AQI: 72, PM2_5: 34, PM10: 54, NO2: 18, SO2: 12 },
    { area: "Whitefield", AQI: 95, PM2_5: 45, PM10: 80, NO2: 20, SO2: 15 },
    { area: "Hebbal", AQI: 110, PM2_5: 55, PM10: 90, NO2: 25, SO2: 18 },
    { area: "BTM Layout", AQI: 88, PM2_5: 40, PM10: 70, NO2: 22, SO2: 14 },
    { area: "Koramangala", AQI: 105, PM2_5: 50, PM10: 85, NO2: 23, SO2: 17 }
  ];

  function getAreaData(areaName) {
    return aqiData.find(item => item.area.toLowerCase() === areaName.toLowerCase());
  }

  function getAQIResponse(message) {
    const msg = message.toLowerCase();


    for (const item of aqiData) {
      if (msg.includes(item.area.toLowerCase())) {
        return `AQI info for ${item.area}:\nAQI: ${item.AQI}\nPM2.5: ${item.PM2_5}\nPM10: ${item.PM10}\nNO2: ${item.NO2}\nSO2: ${item.SO2}`;
      }
    }


    if (msg.includes("highest") || msg.includes("most polluted")) {
      const max = aqiData.reduce((a, b) => (a.AQI > b.AQI ? a : b));
      return `${max.area} has the highest AQI of ${max.AQI}.`;
    }

    if (msg.includes("lowest") || msg.includes("cleanest")) {
      const min = aqiData.reduce((a, b) => (a.AQI < b.AQI ? a : b));
      return `${min.area} has the lowest AQI of ${min.AQI}.`;
    }


    const areas = aqiData.map(x => x.area.toLowerCase());
    const words = msg.split(/\s+/);
    const found = areas.filter(area => msg.includes(area));
    if (found.length === 2) {
      const a1 = getAreaData(found[0]);
      const a2 = getAreaData(found[1]);
      let result = `Comparison between ${a1.area} and ${a2.area}:\n`;
      result += `AQI: ${a1.area} (${a1.AQI}) vs ${a2.area} (${a2.AQI})\n`;
      result += `PM2.5: ${a1.PM2_5} vs ${a2.PM2_5}\n`;
      result += `PM10: ${a1.PM10} vs ${a2.PM10}\n`;
      result += `NO2: ${a1.NO2} vs ${a2.NO2}\n`;
      result += `SO2: ${a1.SO2} vs ${a2.SO2}`;
      return result;
    }

    if (msg.includes("all areas") || msg.includes("show all") || msg.includes("list all") || msg.includes("every area")) {
      let result = "AQI data for all areas:\n";
      for (const item of aqiData) {
        result += `\n${item.area}: AQI ${item.AQI}, PM2.5 ${item.PM2_5}, PM10 ${item.PM10}, NO2 ${item.NO2}, SO2 ${item.SO2}`;
      }
      return result;
    }

    return null;
  }

  async function getBotResponse(userMessage) {
    const aqiReply = getAQIResponse(userMessage);
    if (aqiReply) {
      appendMessage("bot", aqiReply);
      return;
    }

    const apiKey = "AIzaSyCfTWHs1nOU6jq6ka3yMIKWQZXEMmzoji8";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userMessage }] }]
        })
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const data = await response.json();
      const botMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't understand.";
      appendMessage("bot", botMessage);
    } catch (error) {
      console.error("Error fetching bot response:", error);
      appendMessage("bot", "Sorry, something went wrong. Please try again.");
    }
  }
});
