const items = $input.all();
const results = [];

for (const item of items) {
  const message = item.json.message;
  
  results.push({
    json: {
      userMessage: message.text,
      chatId: message.chat.id.toString(),
      userId: message.from.id,
      firstName: message.from.first_name
    }
  });
}

return results;