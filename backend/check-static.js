
const http = require('http');

const imageUrl = 'http://localhost:3000/uploads/flowers/bd97db185891057867.png';

console.log(`Checking ${imageUrl}...`);

http.get(imageUrl, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  
  if (res.statusCode !== 200) {
      console.error('FAILED: Image not accessible');
  } else {
      console.log('SUCCESS: Image found');
  }
}).on('error', (e) => {
  console.error('Error:', e);
});
