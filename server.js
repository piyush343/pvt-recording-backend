import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Client, GatewayIntentBits } from "discord.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 10000;

const TARGET_USER_ID = "851004934455296020";
const TARGET_USERNAME = "blackholegamerz";

app.use(cors());
app.use(express.json());

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Bot logged in as ${client.user.tag}`);
});

client.login(process.env.DISCORD_BOT_TOKEN);

app.post("/api/contact", async (req, res) => {
  try {
    const {
      name,
      discordUsername,
      email,
      channelLink,
      subject,
      message
    } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        error: "Name, email, and message are required."
      });
    }

    const user = await client.users.fetch(TARGET_USER_ID);

    const dmText = `
📩 New Collab Request

👤 Name: ${name}
🎮 Discord Username: ${discordUsername || "N/A"}
📧 Email: ${email}
🔗 Channel Link: ${channelLink || "N/A"}
📝 Subject: ${subject || "N/A"}

💬 Message:
${message}
`;

    await user.send(dmText);

    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: err.message || "Failed to send Discord DM."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
