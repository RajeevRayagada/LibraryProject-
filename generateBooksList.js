const fs = require('fs');
const files = fs.readdirSync('./pdfs').filter(f => f.endsWith('.pdf'));
console.log('const books = [');
files.forEach(f => {
  let title = f.replace('.pdf','').replace(/[_-]/g,' ').replace(/\b\w/g, c => c.toUpperCase());
  console.log(`  { title: "${title}", file: "pdfs/${f}" },`);
});
console.log('];');
