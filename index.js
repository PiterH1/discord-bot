require('dotenv').config();

const fs = require('fs');

const {
    Client,
    GatewayIntentBits,
    PermissionFlagsBits
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.commands = new Map();

const folders = ['./commands', './bans'];

for (const folder of folders) {

    if (!fs.existsSync(folder)) continue;

    const files = fs.readdirSync(folder);

    for (const file of files) {

        const command = require(`${folder}/${file}`);

        client.commands.set(command.name, command);
    }
}

client.once('ready', () => {
    console.log(`✅ Zalogowano jako ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {

    if (message.author.bot) return;

    if (!message.content.startsWith('!')) return;

    const args = message.content.slice(1).trim().split(/ +/);

    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);

    if (command) {
        command.execute(message, args);
    }

    if (message.content === '!ping') {
        message.reply('🏓 Pong!');
    }

    if (message.content === '!hello') {
        message.channel.send('Hej 👋');
    }
});

client.login(process.env.TOKEN);