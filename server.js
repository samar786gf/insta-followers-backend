const express = require("express");
const bodyParser = require("body-parser");
const fetch = require("node-fetch");

const app = express();
app.use(bodyParser.json());

// 🔴 YAHAN KUCH BHI CHANGE NAHI KARNA (Render me env vars aayengi)
const BOT_TOKEN = process.env.8368743972:AAHHW3Mz2EiJKJZOr6MrSQkHFr6Wu2m8evo;
const CHAT_ID = process.env.8452044178;

app.post("/send", async (req, res) => {
  try {
    const { plan, username, phone } = req.body;

    const message = 
`📸 Instagram Followers (DEMO)
-------------------------
Plan: ${plan}
Username: ${username}
Phone: ${phone}
-------------------------`;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message
      })
    });

    res.json({ success: true });
  } catch (error) {
    res.json({ success: false });
  }
});

// 🔴 Render PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});