const fs = require('fs');
const path = require('path');
const { getBotReply } = require("../services/botService");

const handleChat = (req, res) => {
    const { message } = req.body;
    const timestamp = new Date();
    const ref = req.query.ref;

    if (!message || message.trim() === "") {
        return res.status(400).json({ reply: "Message is required." });
    }

    const reply = getBotReply(message.trim());

    const fileName = 'conversation.json';
    const filePath = path.join(__dirname, '../userdata', fileName);

    setTimeout(() => {
        saveConversation(filePath, { userMessage: message.trim(), botReply: reply, timestamp }, ref);
        res.json({ reply });
    }, 2000);
};

function saveConversation(filePath, conversationData, ref) {
    let data = [];

    // Read the current conversation file if it exists
    if (fs.existsSync(filePath) && ref === 'n') {
        const fileData = fs.readFileSync(filePath, 'utf8');
        data = JSON.parse(fileData);
    }

    // Push the new conversation data
    data.push(conversationData);

    // Write the updated conversation data back to the file
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function getConversation(req, res) {
    const directoryPath = path.join(__dirname, '../userdata');

    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            console.error('Error reading conversation directory:', err);
            return res.status(500).json({ error: 'Error reading chat history files.' });
        }

        let allConversations = [];

        // Loop through all files and combine their contents
        files.forEach(file => {
            if (file.endsWith('.json')) {
                const filePath = path.join(directoryPath, file);
                const fileData = fs.readFileSync(filePath, 'utf8');
                const conversations = JSON.parse(fileData);
                allConversations = allConversations.concat(conversations);
            }
        });

        res.json(allConversations);
    });
}

module.exports = { handleChat, getConversation };
