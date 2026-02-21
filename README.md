# 📄 Datomate

Datomate is an AI-powered platform that automates data extraction from scanned documents, images, PDFs, invoices, receipts, and more. It allows users to define custom data extraction templates—called “scanners”—that can be reused and shared across workflows.

> ⚡ Save hours of manual work by transforming images into structured data with just a few clicks.

---

## 🚀 Features

- 🧠 **Custom Scanners** – Define your own fields and data types to extract specific data.
- 📸 **Image & Document Upload** – Upload scans, images, or PDFs for instant processing.
- 🔍 **AI OCR Integration** – Powered by Google Gemini to intelligently extract text from documents.
- 🛠️ **Schema-Based Parsing** – Extract structured data based on your predefined schema.
- 📊 **Data Querying & Operations** – Perform queries or operations on the extracted data.
- 📤 **Export Support** – Export extracted data to CSV, JSON, or use pre-built integrations.
- 🌐 **No Code Setup** – Design once and reuse scanners without writing a single line of code.
- 🔄 **Explore Section** – Import and use pre-built scanners from the community.

---

## 🛠️ Tech Stack

| Layer       | Technology                               |
| ----------- | ---------------------------------------- |
| Frontend    | Next.js, Tailwind CSS                    |
| OCR Engine  | Gemini (Generative AI)                   |
| Backend     | Firebase (Auth & Storage)                |
| Data Export | JSON, CSV                                |
| Platform    | Built using [bolt.new](https://bolt.new) |

---

## 📷 Demo

[https://datomate.netlify.app](https://datomate.netlify.app)

---

## 📦 Installation

> **Note**: This is an early-stage build. You have to setup the environment variables to make it run.

```bash
git clone https://github.com/your-username/datomate.git
cd datomate
npm install
npm run dev
```


## 🔐 Environment Variables

Create a `.env.local` file with the following values:

```bash
# Client-side Firebase SDK config (safe to expose to browser)
NEXT_PUBLIC_FIREBASE_API=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=

# Server-side Firebase Admin SDK credentials (keep private)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

# Server-side Gemini API key (keep private)
GEMINI_API_KEY=
```

> Keep `NEXT_PUBLIC_*` variables only for browser-required client SDK config (for example `lib/firebase-config.ts`).

---

