# 🤖 AI RAG Knowledge Base Bot - Telegram Chatbot

##  Overview

Proyek ini adalah **sistem Retrieval-Augmented Generation (RAG)** yang mengintegrasikan **Telegram Bot** dengan **AI Llama 3** untuk menjawab pertanyaan karyawan berdasarkan dokumen SOP perusahaan. Sistem ini secara otomatis memproses dokumen dari Google Drive, menyimpannya dalam vector database, dan memberikan jawaban yang akurat berdasarkan konteks dokumen.

## 🎯 Fitur Utama

- ✅ **Automated Document Ingestion** - Otomatis memproses file PDF/TXT dari Google Drive
- ✅ **Semantic Search** - Mencari informasi relevan menggunakan vector embeddings
- ✅ **AI-Powered Responses** - Generate jawaban natural menggunakan Groq (Llama 3)
- ✅ **Real-time Chat** - Integrasi langsung dengan Telegram Bot
- ✅ **Multi-format Support** - Mendukung PDF dan TXT files
- ✅ **Scalable Architecture** - Menggunakan Pinecone untuk vector storage

## ️ Tech Stack

### Core Technologies
- **n8n** - Workflow automation platform
- **Telegram Bot API** - Chat interface
- **Groq API** - AI inference (Llama 3.3 70B)
- **Cohere API** - Text embeddings (embed-english-v3.0)
- **Pinecone** - Vector database
- **Google Drive API** - Document storage

### AI & Machine Learning
- **Model**: Llama 3.3 70B Versatile
- **Embeddings**: Cohere embed-english-v3.0 (1024 dimensions)
- **Vector Database**: Pinecone (Cosine similarity)

## 🏗️ Arsitektur Sistem

### Workflow 1: Document Ingestion Pipeline
Google Drive Trigger → Download File → Extract Text → Split into Chunks →
Generate Embeddings → Store in Pinecone

### Workflow 2: Chatbot Query Pipeline
Telegram Message → Extract Query → Generate Query Embedding →
Search Pinecone → Build Prompt with Context → Generate AI Response →
Send Reply to Telegram

##  Arsitektur Diagram
─────────────────┐
│ Google Drive │
│ (SOP Documents)│
└────────┬────────┘
│ Auto-trigger
▼
┌─────────────────┐ ┌──────────────┐
│ n8n Workflow 1 │────▶│ Pinecone │
│ (Ingestion) │ │ Vector Store │
└─────────────────┘ └──────┬───────┘
│
─────────────────┐ ┌──────▼───────┐
│ Telegram Bot │────▶│ n8n Workflow│
│ (User Query) │ │ 2 (Query) │
└─────────────────┘ └──────┬───────┘
│
┌──────────▼──────────┐
│ Groq AI (Llama 3) │
│ Generate Response │
└──────────┬──────────┘
│
┌──────────▼──────────┐
│ Reply to Telegram │
└─────────────────────┘

## 🚀 Cara Setup

### Prerequisites
- Akun n8n (self-hosted atau cloud)
- Telegram Bot Token (dari BotFather)
- Groq API Key
- Cohere API Key
- Pinecone API Key
- Google Drive API credentials

### Langkah Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/username/ai-rag-knowledge-base.git
   cd ai-rag-knowledge-base
2. Setup n8n Workflows
Import workflow files ke n8n
3. Configure credentials untuk semua services
Set up Google Drive trigger folder
Configure API Keys
Groq API: https://console.groq.com
Cohere API: https://dashboard.cohere.com
Pinecone: https://app.pinecone.io
Telegram Bot: https://t.me/BotFather
4. Upload Documents
Upload file SOP (PDF/TXT) ke folder Google Drive yang sudah dikonfigurasi
Workflow akan otomatis memproses dan menyimpan ke Pinecone
5. Test Chatbot
Buka Telegram dan cari bot Anda
Kirim pertanyaan tentang SOP
Bot akan menjawab berdasarkan dokumen

📸 Demo
Contoh Percakapan
User: Berapa hari cuti tahunan?
Bot: Berdasarkan poin 3.a SOP Pengajuan Cuti Karyawan PT Demo Teknologi Indonesia, cuti tahunan adalah sebanyak 12 hari kerja per tahun untuk karyawan yang telah bekerja minimal 1 tahun.

User: Bagaimana prosedur pengajuan cuti?
Bot: Berdasarkan SOP, prosedur pengajuan cuti terdiri dari 5 tahap:
Diskusi dengan atasan (H-7)
Pengisian form HRIS (H-5)
Persetujuan atasan (H-3)
Validasi HRD (H-2)
Handover tugas (H-1)

User: Apa sanksi jika tidak mengikuti SOP?
Bot: Berdasarkan poin 6 SOP, sanksi pelanggaran adalah:
Pelanggaran 1: SP 1 (6 bulan)
Pelanggaran 2: SP 2
Pelanggaran 3: SP 3 → PHK

🎓 Learning Outcomes
Proyek ini mendemonstrasikan kemampuan dalam:
RAG Architecture - Implementasi Retrieval-Augmented Generation
Vector Databases - Penggunaan Pinecone untuk semantic search
AI Integration - Integrasi multiple AI APIs (Groq, Cohere)
Workflow Automation - n8n untuk orchestrating complex workflows
API Development - REST API integration dan webhook handling
Document Processing - Text extraction dan chunking strategies

Technical Highlights
Embedding Strategy
Model: Cohere embed-english-v3.0
Dimensions: 1024
Input type: search_document (untuk indexing), search_query (untuk query)

Chunking Strategy
Chunk size: 400 characters
Overlap: 50 characters
Result: ~49 chunks per document

Prompt Engineering
Context-aware prompting
Fallback handling untuk informasi tidak tersedia
Structured output formatting

📈 Future Improvements
Support untuk multiple documents dan versions
Implement RAGAS untuk evaluasi kualitas RAG
Add conversation memory untuk multi-turn dialogue
Implement hybrid search (keyword + semantic)
Add admin dashboard untuk monitoring
Support untuk bahasa Indonesia embeddings

🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

📄 License
This project is open source and available under the MIT License.

👨‍💻 Author
[Nama Anda]
LinkedIn: linkedin.com/in/username
Email: email@example.com
Portfolio: website-anda.com

⭐ Jika proyek ini membantu, jangan lupa untuk memberikan star!
