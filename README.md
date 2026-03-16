# FAST-NUCES Student Chatbot (RAG System)

[![Python](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/) 
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A **Retrieval-Augmented Generation (RAG) Chatbot** built for **FAST-NUCES students**, designed to provide instant, context-aware answers from academic resources and internal knowledge bases.

---

## 🚀 Features

- **Contextual Q&A:** Provides answers based on university documents and knowledge bases.
- **RAG Architecture:** Combines semantic search with a Large Language Model (LLM) for precise responses.
- **Multilingual Support:** English and other languages relevant for students.
- **Scalable Backend:** Python + MongoDB backend to handle large data and conversation logs.
- **Rate-Limit Safe:** Implements retries and caching for API limitations.

---

## 🏗 Architecture Overview

1. **Document Ingestion**  
   Upload PDFs, text files, or FAQs for the bot to read and chunk them into smaller segments.

2. **Vector Embeddings**  
   Generate embeddings for each chunk using a high-performance embedding model and store in MongoDB for semantic search.

3. **Semantic Search**  
   Retrieve top relevant chunks for each query via cosine similarity, providing context for the LLM.

4. **LLM Query & Response Generation**  
   Send context + user query to the LLM (`nousresearch/hermes-3-llama-3.1-405b:free`) to generate an accurate response.

5. **Frontend Integration (Optional)**  
   Can be deployed as a web chat or other interface for student interaction.

---

## 💻 Tech Stack

- **Backend:** Python 3.10+  
- **Database:** MongoDB  
- **LLM Provider:** OpenRouter / DeepSeek API  
- **Vector Search:** FAISS / Chroma / MongoDB Atlas  
- **Environment Management:** venv / pip  
- **Other Libraries:** `langchain`, `pymongo`, `openai`, `python-dotenv`

---

## ⚡ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/fast-nuces-rag-chatbot.git
cd fast-nuces-rag-chatbot
