const items = $input.all();
const results = [];
const chunkSize = 400;

for (const item of items) {
  let text = item.json.data || item.json.text || '';
  const source = item.json.source || item.json.filename || 'unknown';
  
  if (!text || text.trim().length === 0) {
    continue;
  }
  
  text = text.replace(/[^\x20-\x7E\n\r\t|]/g, '');
  text = text.replace(/\|/g, '\n');
  
  for (let i = 0; i < text.length; i += chunkSize) {
    const chunk = text.substring(i, i + chunkSize);
    
    if (chunk.trim().length > 0) {
      results.push({
        json: {
          text: chunk,
          source: source,
          chunkIndex: Math.floor(i / chunkSize)
        }
      });
    }
  }
}

return results;