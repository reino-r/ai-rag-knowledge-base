# 🤖 AI RAG Knowledge Base Bot

> Telegram chatbot berbasis **Retrieval-Augmented Generation (RAG)** yang menjawab pertanyaan karyawan berdasarkan dokumen SOP perusahaan secara otomatis dan akurat.

---

## 📋 Daftar Isi

- [Overview](#-overview)
- [Fitur Utama](#-fitur-utama)
- [Tech Stack](#️-tech-stack)
- [Arsitektur Sistem](#️-arsitektur-sistem)
- [Cara Setup](#-cara-setup)
- [Demo](#-demo)
- [Learning Outcomes](#-learning-outcomes)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

Proyek ini mengintegrasikan **Telegram Bot** dengan **AI Llama 3** untuk membangun sistem RAG yang memproses dokumen SOP perusahaan dari Google Drive, menyimpannya ke vector database, lalu memberikan jawaban natural yang akurat kepada karyawan secara real-time.

---

## 🎯 Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 📥 **Automated Document Ingestion** | Otomatis memproses file PDF/TXT dari Google Drive |
| 🔍 **Semantic Search** | Pencarian informasi relevan menggunakan vector embeddings |
| 🤖 **AI-Powered Responses** | Generate jawaban natural menggunakan Groq (Llama 3) |
| 💬 **Real-time Chat** | Integrasi langsung dengan Telegram Bot |
| 📄 **Multi-format Support** | Mendukung file PDF dan TXT |
| 📦 **Scalable Architecture** | Vector storage dengan Pinecone |

---

## 🛠️ Tech Stack

### Core Technologies
- **n8n** — Workflow automation platform
- **Telegram Bot API** — Chat interface
- **Groq API** — AI inference (Llama 3.3 70B)
- **Cohere API** — Text embeddings (embed-english-v3.0)
- **Pinecone** — Vector database
- **Google Drive API** — Document storage

### AI & Machine Learning
| Komponen | Detail |
|---|---|
| Model | Llama 3.3 70B Versatile |
| Embeddings | Cohere embed-english-v3.0 |
| Dimensions | 1024 |
| Vector DB | Pinecone (Cosine similarity) |

---

## 🏗️ Arsitektur Sistem

### Workflow 1 — Document Ingestion Pipeline
```
Google Drive Trigger
       ↓
 Download File
       ↓
 Extract Text
       ↓
Split into Chunks
       ↓
Generate Embeddings
       ↓
 Store in Pinecone
```

### Workflow 2 — Chatbot Query Pipeline
```
Telegram Message
       ↓
  Extract Query
       ↓
Generate Query Embedding
       ↓
  Search Pinecone
       ↓
Build Prompt with Context
       ↓
Generate AI Response (Groq)
       ↓
 Send Reply to Telegram
```

### Diagram Arsitektur
```
┌─────────────────┐
│  Google Drive   │
│ (SOP Documents) │
└────────┬────────┘
         │ Auto-trigger
         ▼
┌─────────────────┐       ┌──────────────────┐
│  n8n Workflow 1 │──────▶│    Pinecone       │
│   (Ingestion)   │       │  Vector Store     │
└─────────────────┘       └────────┬─────────┘
                                   │
┌─────────────────┐       ┌────────▼─────────┐
│  Telegram Bot   │──────▶│  n8n Workflow 2  │
│  (User Query)   │       │     (Query)      │
└─────────────────┘       └────────┬─────────┘
                                   │
                          ┌────────▼─────────┐
                          │  Groq (Llama 3)  │
                          │ Generate Response│
                          └────────┬─────────┘
                                   │
                          ┌────────▼─────────┐
                          │ Reply to Telegram│
                          └──────────────────┘
```

---

## 🚀 Cara Setup

### Prerequisites

Pastikan Anda sudah memiliki akun/akses berikut:
- [ ] n8n (self-hosted atau cloud)
- [ ] Telegram Bot Token — dari [BotFather](https://t.me/BotFather)
- [ ] Groq API Key — [console.groq.com](https://console.groq.com)
- [ ] Cohere API Key — [dashboard.cohere.com](https://dashboard.cohere.com)
- [ ] Pinecone API Key — [app.pinecone.io](https://app.pinecone.io)
- [ ] Google Drive API Credentials

### Langkah Instalasi

**1. Clone Repository**
```bash
git clone https://github.com/username/ai-rag-knowledge-base.git
cd ai-rag-knowledge-base
```

**2. Setup n8n Workflows**
- Import workflow files ke n8n
- Configure credentials untuk semua services
- Set up folder trigger di Google Drive

**3. Configure API Keys**

Tambahkan credentials berikut di n8n:
```
GROQ_API_KEY=...
COHERE_API_KEY=...
PINECONE_API_KEY=...
TELEGRAM_BOT_TOKEN=...
```

**4. Upload Dokumen**

Upload file SOP (PDF/TXT) ke folder Google Drive yang sudah dikonfigurasi. Workflow akan otomatis memproses dan menyimpannya ke Pinecone.

**5. Test Chatbot**

Buka Telegram, cari bot Anda, dan kirim pertanyaan seputar SOP.

---

## 📸 Demo

### Contoh Percakapan

**Pertanyaan tentang hak cuti:**
```
👤 User : Berapa hari cuti tahunan?

🤖 Bot  : Berdasarkan poin 3.a SOP Pengajuan Cuti Karyawan PT Demo
          Teknologi Indonesia, cuti tahunan adalah 12 hari kerja per
          tahun untuk karyawan yang telah bekerja minimal 1 tahun.
```

**Pertanyaan tentang prosedur:**
```
👤 User : Bagaimana prosedur pengajuan cuti?

🤖 Bot  : Berdasarkan SOP, prosedur pengajuan cuti terdiri dari 5 tahap:
          1. Diskusi dengan atasan (H-7)
          2. Pengisian form HRIS (H-5)
          3. Persetujuan atasan (H-3)
          4. Validasi HRD (H-2)
          5. Handover tugas (H-1)
```

**Pertanyaan tentang sanksi:**
```
👤 User : Apa sanksi jika tidak mengikuti SOP?

🤖 Bot  : Berdasarkan poin 6 SOP, sanksi pelanggaran adalah:
          - Pelanggaran 1 → SP 1 (masa berlaku 6 bulan)
          - Pelanggaran 2 → SP 2
          - Pelanggaran 3 → SP 3 → PHK
```

---

## 🎓 Learning Outcomes

Proyek ini mendemonstrasikan kemampuan dalam:

- **RAG Architecture** — Implementasi Retrieval-Augmented Generation end-to-end
- **Vector Databases** — Penggunaan Pinecone untuk semantic search
- **AI Integration** — Integrasi multiple AI APIs (Groq, Cohere)
- **Workflow Automation** — Orkestrasi workflow kompleks dengan n8n
- **API Development** — REST API integration dan webhook handling
- **Document Processing** — Strategi text extraction dan chunking

### Technical Highlights

**Embedding Strategy**
```
Model      : Cohere embed-english-v3.0
Dimensions : 1024
Input type : search_document (indexing) | search_query (retrieval)
```

**Chunking Strategy**
```
Chunk size : 400 characters
Overlap    : 50 characters
Output     : ~49 chunks per document
```

**Prompt Engineering**
- Context-aware prompting
- Fallback handling untuk informasi yang tidak tersedia
- Structured output formatting

---

## 📈 Future Improvements

- [ ] Support untuk multiple document versions
- [ ] Implementasi RAGAS untuk evaluasi kualitas RAG
- [ ] Conversation memory untuk multi-turn dialogue
- [ ] Hybrid search (keyword + semantic)
- [ ] Admin dashboard untuk monitoring
- [ ] Dukungan embeddings Bahasa Indonesia

---

## 🤝 Contributing

Pull requests are welcome! Untuk perubahan besar, mohon buka issue terlebih dahulu untuk mendiskusikan apa yang ingin diubah.

---

## 📄 License

Proyek ini open source dan tersedia di bawah [MIT License](LICENSE).

---

## 👨‍💻 Author

**[Nama Anda]**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-blue?style=flat&logo=linkedin)](https://linkedin.com/in/username)
[![Email](https://img.shields.io/badge/Email-red?style=flat&logo=gmail)](mailto:email@example.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-green?style=flat&logo=web)](https://website-anda.com)

---

> ⭐ Jika proyek ini membantu, jangan lupa untuk memberikan **star** pada repo ini!
