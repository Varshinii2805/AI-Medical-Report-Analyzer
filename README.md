<div align="center">

# 🩺 MediScan AI

### AI-Powered Medical Report Analyzer

Understand your medical laboratory reports through simple AI-powered explanations.

**Built with HTML • CSS • JavaScript • Node.js • OpenAI API**

</div>

---

## 🌟 About the Project

MediScan AI is an AI-powered web application designed to help users understand their medical laboratory reports in simple and understandable language.

Users can upload medical reports and receive explanations of test results, abnormal values, and possible health-related significance.

The application also provides general diet and nutrition information and allows users to download their analysis as a PDF.

## ✨ Features

- 📄 Upload medical reports in PDF, JPG, PNG and TXT formats.
- 🔍 Extract text from PDF and image reports.
- 🤖 AI-powered medical report explanations.
- 📊 Display test results in a structured table.
- ⚠️ Identify abnormal and borderline values.
- 🥗 General diet and nutrition information.
- 📥 Download analysis as PDF.
- 💻 Simple and user-friendly interface.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| AI Integration | OpenAI API |
| PDF Text Extraction | PDF.js |
| Image Text Recognition | Tesseract.js |
| PDF Generation | jsPDF |
| Other Tools | Git, GitHub, VS Code |

## 📂 Project Structure

```text
AI-Medical-Report-Analyzer/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── .env
```

**Note:** The `.env` file is kept locally and must never be uploaded to GitHub.

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Varshinii2805/AI-Medical-Report-Analyzer.git
```

### 2. Navigate to the Project Folder

```bash
cd AI-Medical-Report-Analyzer
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure API Key

Create a `.env` file in the project folder.

Add your OpenAI API key:

```env
OPENAI_API_KEY=your_api_key_here
```

Never share or upload your API key.

### 5. Start the Backend

```bash
node server.js
```

### 6. Open the Application

Open `index.html` in your browser using Live Server.

## 🔄 How It Works

1. User uploads a medical laboratory report.
2. The application extracts text from the uploaded file.
3. Extracted text is sent to the backend.
4. The OpenAI API analyzes the report.
5. Results and explanations are displayed on the website.
6. Users can download the analysis as a PDF.

## 🔮 Future Enhancements

- Improved medical report formatting.
- More structured nutritional recommendations.
- Enhanced report analysis and presentation.
- Support for additional laboratory report formats.

## ⚠️ Disclaimer

MediScan AI is an educational medical report explanation tool.

It does not provide medical diagnoses, prescribe treatments, or replace professional medical advice. Users should consult qualified healthcare professionals for medical interpretation and decisions.

## 👩‍💻 Developer

**Varshini M**

B.Tech Information Technology

GitHub: [@Varshinii2805](https://github.com/Varshinii2805)

---

<div align="center">

### 💙 MediScan AI

*Making medical reports easier to understand.*

</div>
