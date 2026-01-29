
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 1234,
  path: '/v1/models',
  method: 'GET',
};

const req = http.request(options, (res) => {
  let data = '';

  console.log(`Status Code: ${res.statusCode}`);

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log('Available Models:', parsed.data.map(m => m.id));
      console.log('✅ LM Studio Connection Successful!');
    } catch (e) {
      console.error('Failed to parse response:', e);
      console.log('Raw Response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Could not connect to LM Studio:', error.message);
  console.log('Make sure LM Studio is running and the Local Server is started on port 1234.');
});

req.end();
