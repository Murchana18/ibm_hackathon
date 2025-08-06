// Simple test script to check if mock server is running
import http from 'http';

function testEndpoint(path, description) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 8000,
      path: path,
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        console.log(`✅ ${description}: Status ${res.statusCode}`);
        try {
          const json = JSON.parse(data);
          console.log(`   Response: ${JSON.stringify(json, null, 2)}`);
        } catch (e) {
          console.log(`   Response: ${data}`);
        }
        resolve();
      });
    });

    req.on('error', (err) => {
      console.log(`❌ ${description}: ${err.message}`);
      reject(err);
    });

    req.setTimeout(5000, () => {
      console.log(`⏰ ${description}: Timeout after 5 seconds`);
      req.destroy();
      reject(new Error('Timeout'));
    });

    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Mock Server Endpoints...\n');
  
  const tests = [
    ['/', 'Root endpoint'],
    ['/health', 'Health check'],
    ['/api/jobs', 'Jobs API']
  ];

  for (const [path, description] of tests) {
    try {
      await testEndpoint(path, description);
    } catch (error) {
      // Continue with next test
    }
    console.log(''); // Add spacing
  }
  
  console.log('🏁 Tests completed!');
}

runTests();