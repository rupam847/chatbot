const botData = require("../data/bot.json");
const { findBestMatch } = require("../utils/matcher");

const getBotReply = (userMessage) => {
    const match = findBestMatch(userMessage, botData);

    if (match) {
        return match.response;
    }

    return "Sorry, I don't understand. Can you ask about our shoes, prices, or sizes?";
};

module.exports = { getBotReply };
