require("dotenv").config();
const { Client, GatewayIntentBits, Collection } = require("discord.js");
const fs = require("fs");
const db = require("./database");

// Client oluştur
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

// Komut koleksiyonu
client.commands = new Collection();
const commandFiles = fs.readdirSync("./commands").filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  if (!command.data || !command.execute) {
    console.log(`${file} hatalı komut!`);
    continue;
  }
  client.commands.set(command.data.name, command);
}

// Mesaj sayma (kalıcı)
client.on("messageCreate", message => {
  if (message.author.bot) return;

  const userId = message.author.id;
  const row = db.prepare("SELECT count FROM messages WHERE userId = ?").get(userId);

  if (row) {
    db.prepare("UPDATE messages SET count = ? WHERE userId = ?").run(row.count + 1, userId);
  } else {
    db.prepare("INSERT INTO messages (userId, count) VALUES (?, ?)").run(userId, 1);
  }
});

// Bot hazır olunca
client.once("ready", () => {
  console.log(`✅ ${client.user.tag} aktif!`);
});

// Slash command handler
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "❌ Komut çalışırken hata oluştu!",
        ephemeral: true
      });
    } else {
      await interaction.reply({
        content: "❌ Komut çalışırken hata oluştu!",
        ephemeral: true
      });
    }
  }
});

// Hata yakalama
process.on("unhandledRejection", error => console.error("Unhandled promise rejection:", error));
process.on("uncaughtException", error => console.error("Uncaught exception:", error));

// Botu başlat
client.login(process.env.TOKEN);