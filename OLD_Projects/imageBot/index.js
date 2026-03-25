require('dotenv').config();

// Discord.js versions ^13.0 require us to explicitly define client intents
const { Client, Intents } = require('discord.js');
const client = new Client({ intents: [Intents.FLAGS.GUILDS, Intents.FLAGS.GUILD_MESSAGES] });

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', msg => {
  console.log(msg);
  if (msg.author.bot) {
    return;
  }
  //msg.reply(`Hello ${msg.author.username}`);
  msg.reply('/imagine Great at 3D film vibes, capable of complex scenes with rich color. Storyboard time!');
});

// Log in 
client.login(process.env.CLIENT_TOKEN);