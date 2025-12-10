const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('../../Seabass Vinyl Price List 01.02.2025.pdf');

pdf(dataBuffer).then(function (data) {
    console.log("PDF TEXT START");
    console.log(data.text);
    console.log("PDF TEXT END");
}).catch(err => {
    console.error("Error reading PDF:", err);
});
