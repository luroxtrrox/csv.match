# CSV Text Generator

Web tool that reads CSV files (Column A), generates personalized text using templates, and compares/highlights matches between two CSV files.

## Features

- **CSV Upload**: Reads names from Column A of CSV files
- **Text Generation**: Replace `[!!!]` placeholder with each name from CSV
- **Batch Processing**: Generate personalized text for all entries at once
- **CSV Comparison**: Compare two CSV files and highlight matching entries
- **Export**: Download generated text as `.txt` file

## How It Works

1. Upload CSV file (reads Column A only)
2. Write template using `[!!!]` as placeholder
3. Click Generate to create personalized text for each name
4. Download results

## Example

**CSV Input (Column A):**
```
John Doe
Jane Smith
```

**Template:**
```
Hello [!!!], welcome!
```

**Output:**
```
Hello John Doe, welcome!


Hello Jane Smith, welcome!
```

## CSV Comparison

Upload two CSV files to compare Column A from both files. Matching entries are highlighted.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- FileReader API
- 100% client-side (no server)

## Files

- `index.html` - Main interface
- `script.js` - Logic
- `style.css` - Styling
- `sample.csv` - Example file