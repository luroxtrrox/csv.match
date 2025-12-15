// Store names from CSV
let namesArray = [];
let generatedText = '';

// Get DOM elements
const csvFileInput = document.getElementById('csvFile');
const namesList = document.getElementById('namesList');
const textInput = document.getElementById('textInput');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const output = document.getElementById('output');

// Handle CSV file upload
csvFileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const content = e.target.result;
            parseCSV(content);
        };
        
        reader.readAsText(file);
    }
});

// Parse CSV and extract names from column A
function parseCSV(content) {
    namesArray = [];
    const lines = content.split('\n');
    
    // Extract column A (first column) from each row
    lines.forEach((line, index) => {
        if (line.trim()) {
            // Split by comma, taking into account quoted values
            const columns = line.split(',').map(col => col.trim().replace(/^"|"$/g, ''));
            const name = columns[0]; // Column A
            
            if (name) {
                namesArray.push(name);
            }
        }
    });
    
    displayNames();
    checkGenerateButton();
}

// Display loaded names
function displayNames() {
    namesList.innerHTML = '';
    
    if (namesArray.length > 0) {
        const countDiv = document.createElement('div');
        countDiv.className = 'name-tag';
        countDiv.innerHTML = `<strong>Names loaded:</strong> <span class="name-count">${namesArray.length}</span>`;
        namesList.appendChild(countDiv);
        
        // Show first few names as preview
        const previewCount = Math.min(5, namesArray.length);
        for (let i = 0; i < previewCount; i++) {
            const nameTag = document.createElement('div');
            nameTag.className = 'name-tag';
            nameTag.textContent = namesArray[i];
            namesList.appendChild(nameTag);
        }
        
        if (namesArray.length > 5) {
            const moreTag = document.createElement('div');
            moreTag.className = 'name-tag';
            moreTag.textContent = `...and ${namesArray.length - 5} more`;
            namesList.appendChild(moreTag);
        }
    }
}

// Check if generate button should be enabled
function checkGenerateButton() {
    if (namesArray.length > 0 && textInput.value.trim() && textInput.value.includes('[!!!]')) {
        generateBtn.disabled = false;
    } else {
        generateBtn.disabled = true;
    }
}

// Listen for text input changes
textInput.addEventListener('input', checkGenerateButton);

// Generate text with replaced names
generateBtn.addEventListener('click', function() {
    const template = textInput.value;
    const results = [];
    
    // Generate text for each name
    namesArray.forEach((name) => {
        // Replace all [!!!] with the current name
        const personalizedText = template.replace(/\[!!!\]/g, name);
        results.push(personalizedText);
    });
    
    // Join with 2 blank lines between each text
    generatedText = results.join('\n\n\n');
    
    // Display output
    output.textContent = generatedText;
    
    // Show download button
    downloadBtn.style.display = 'inline-block';
});

// Download generated text
downloadBtn.addEventListener('click', function() {
    const blob = new Blob([generatedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated_text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});
