const analyzeBtn = document.getElementById("analyzeBtn");
const reportFile = document.getElementById("reportFile");
const result = document.getElementById("result");
const downloadBtn = document.getElementById("downloadBtn");
let latestAnalysis = "";

// Extract text from PDF
async function readPDF(file) {
    const pdfData = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        text += content.items.map(item => item.str).join(" ") + "\n";
    }

    return text;
}

// Extract text from image
async function readImage(file) {
    const worker = await Tesseract.createWorker("eng");

    try {
        const response = await worker.recognize(file);
        return response.data.text;
    } finally {
        await worker.terminate();
    }
}

// Display messages
function showMessage(message) {
    result.textContent = message;
}

// Analyze button
analyzeBtn.addEventListener("click", async function () {

    const file = reportFile.files[0];

    if (!file) {
        showMessage("Please upload a medical report first.");
        return;
    }

    if (file.size === 0) {
        showMessage("The uploaded file is empty.");
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showMessage("File size must be less than 10 MB.");
        return;
    }

    const extension = file.name.split(".").pop().toLowerCase();

    try {
        analyzeBtn.disabled = true;
        analyzeBtn.textContent = "Analyzing...";
        showMessage("Reading your medical report...");

        let reportText = "";

        if (extension === "pdf") {
            reportText = await readPDF(file);
        } 
        else if (["jpg", "jpeg", "png"].includes(extension)) {
            reportText = await readImage(file);
        } 
        else if (extension === "txt") {
            reportText = await file.text();
        } 
        else {
            throw new Error("Unsupported file format.");
        }

        if (!reportText.trim()) {
            throw new Error("No readable text found in the report.");
        }

        if (reportText.length > 20000) {
            throw new Error("Report text is too long. Please upload a shorter report.");
        }

        showMessage("Sending report for AI analysis...");

        const response = await fetch("http://localhost:5000/api/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                reportText: reportText
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }
        latestAnalysis = data.analysis;
downloadBtn.style.display = "inline-block";

        result.innerHTML = "";

const heading = document.createElement("h3");
heading.textContent = "Medical Report Analysis";
heading.style.marginBottom = "20px";

const table = document.createElement("table");

table.style.width = "100%";
table.style.borderCollapse = "collapse";
table.style.background = "#FFFFFF";

const header = document.createElement("thead");

header.innerHTML = `
    <tr style="background:#102A43;color:white;">
        <th style="padding:14px;">Test</th>
        <th style="padding:14px;">Result</th>
        <th style="padding:14px;">Interpretation</th>
    </tr>
`;

const tbody = document.createElement("tbody");

// Extract analysis lines
const lines = data.analysis.split("\n");

lines.forEach(line => {

    const match = line.match(/^\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|$/);

    if (match && !match[1].includes("---") && match[1] !== "Test") {

        const row = document.createElement("tr");

        [match[1], match[2], match[3]].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            cell.style.padding = "14px";
            cell.style.border = "1px solid #E2E8F0";

            row.appendChild(cell);

        });

        tbody.appendChild(row);
    }

});

table.appendChild(header);
table.appendChild(tbody);

result.appendChild(heading);

if (tbody.children.length > 0) {
    result.appendChild(table);
}

// Display the remaining AI explanation
const remainingText = data.analysis
    .split("\n")
    .filter(line => !line.trim().startsWith("|"))
    .join("\n")
    .trim();

const analysis = document.createElement("div");

analysis.style.whiteSpace = "pre-wrap";
analysis.style.lineHeight = "1.8";
analysis.style.marginTop = "25px";

analysis.textContent = remainingText;

result.appendChild(analysis);

    } 
    catch (error) {
        showMessage(error.message || "Unable to analyze the report.");
    } 
    finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Report";
    }

});
// Download analysis as PDF
downloadBtn.addEventListener("click", function () {

    if (!latestAnalysis) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("MediScan AI - Medical Report Analysis", 15, 20);

    doc.setFontSize(10);

    const lines = doc.splitTextToSize(latestAnalysis, 180);

    let y = 35;

    lines.forEach(line => {
        if (y > 275) {
            doc.addPage();
            y = 20;
        }

        doc.text(line, 15, y);
        y += 6;
    });

    doc.save("MediScan-Analysis.pdf");

});