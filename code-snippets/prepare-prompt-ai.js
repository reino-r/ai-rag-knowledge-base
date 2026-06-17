const items = $input.all();
const results = [];

for (const item of items) {
  const extractNode = $('Extract Data Pesan').item;
  const userMessage = extractNode?.json?.userMessage || 'Pertanyaan tidak diketahui';
  const chatId = extractNode?.json?.chatId?.toString() || 'unknown';
  
  let context = '';
  const matches = item.json.results?.matches || [];
  
  for (const match of matches) {
    if (match.metadata?.text) {
      context += match.metadata.text + '\n\n';
    }
  }
  
  if (!context || context.trim().length === 0) {
    context = 'Tidak ada dokumen SOP yang ditemukan di database.';
  }
  
  const prompt = `Kamu adalah asisten HR profesional di PT Demo Teknologi Indonesia.

📖 KONTEKS DARI DOKUMEN SOP:
${context}

❓ PERTANYAAN KARYAWAN:
${userMessage}

📋 INSTRUKSI JAWABAN:
- Jawab dengan jelas, ringkas, dan profesional menggunakan bahasa Indonesia.
- Rujuk langsung pada poin SOP yang relevan.
- Jika informasi tidak ada di konteks, WAJIB jawab: "Maaf, informasi tersebut tidak tersedia dalam SOP. Silakan hubungi HRD untuk informasi lebih lanjut."

JAWABAN:`;

  results.push({
    json: {
      prompt: prompt,
      userQuestion: userMessage,
      chatId: chatId,
      context: context
    }
  });
}

return results;