const findBestMatch = (message, botData) => {
    const lowerMessage = message.toLowerCase();

    for (let item of botData) {
        for (let keyword of item.keywords) {
            if (lowerMessage.includes(keyword.toLowerCase())) {
                return item;
            }
        }
    }

    return null;
};

module.exports = { findBestMatch };
