const fs = require('fs');
const path = require('path');

// Input and output file paths
const inputFile = path.join(__dirname, 'data.tsv'); // Replace with your actual TSV file path
const outputFile = path.join(__dirname, 'output.csv'); 

// Read the TSV file
fs.readFile(inputFile, 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }

    // Split data into lines
    const lines = data.trim().split('\n');

    // Extract headers (years) from the first line
    const headers = lines[0].split('\t').slice(1); // Remove 'Country Code' from headers

    const outputRows = [['Country Code', 'Year', 'Population']]; // Define CSV headers

    // Process each row (skip the first line since it's headers)
    for (let i = 1; i < lines.length; i++) {
        const columns = lines[i].split('\t');
        const countryCode = columns[0];

        // Convert each year column into a new row
        for (let j = 1; j < columns.length; j++) {
            outputRows.push([countryCode, headers[j - 1], columns[j]]);
        }
    }

    // Convert array to CSV format
    const csvData = outputRows.map(row => row.join(',')).join('\n');

    // Write to a new CSV file
    fs.writeFile(outputFile, csvData, (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
        }
        console.log(`Converted data saved to ${outputFile}`);
    });
});
