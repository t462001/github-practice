const http = require('http');

function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        console.log(`\n[${options.method}] ${options.path}`);
        console.log(`Status: ${res.statusCode}`);
        try {
          const parsedData = JSON.parse(responseData);
          console.log('Response:', JSON.stringify(parsedData, null, 2));
          resolve(parsedData);
        } catch (e) {
          console.log('Response:', responseData);
          resolve(responseData);
        }
      });
    });

    req.on('error', (error) => {
      console.error('Error:', error);
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function testEndpoints() {
  const baseOptions = {
    hostname: 'localhost',
    port: 5000,
    headers: {
      'Content-Type': 'application/json',
    }
  };

  try {
    // Test Habits API
    console.log('\n=== Testing Habits API ===');
    
    // Create a habit
    const newHabit = {
      name: 'Morning Meditation',
      description: '10 minutes mindfulness practice',
      frequency: 'daily',
      goal: 10
    };
    
    const createdHabit = await makeRequest({
      ...baseOptions,
      path: '/api/habits',
      method: 'POST'
    }, newHabit);

    // Get all habits
    await makeRequest({
      ...baseOptions,
      path: '/api/habits',
      method: 'GET'
    });

    // Test Reminders API
    console.log('\n=== Testing Reminders API ===');
    
    // Create a reminder
    const newReminder = {
      title: 'Team Meeting',
      description: 'Weekly sync-up',
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      priority: 'high'
    };
    
    const createdReminder = await makeRequest({
      ...baseOptions,
      path: '/api/reminders',
      method: 'POST'
    }, newReminder);

    // Get all reminders
    await makeRequest({
      ...baseOptions,
      path: '/api/reminders',
      method: 'GET'
    });

    // Test Books API
    console.log('\n=== Testing Books API ===');
    
    // Create a book
    const newBook = {
      title: 'The Pragmatic Programmer',
      author: 'Dave Thomas, Andy Hunt',
      genre: 'Technology',
      status: 'reading',
      pages: 352,
      currentPage: 45
    };
    
    const createdBook = await makeRequest({
      ...baseOptions,
      path: '/api/books',
      method: 'POST'
    }, newBook);

    // Get all books
    await makeRequest({
      ...baseOptions,
      path: '/api/books',
      method: 'GET'
    });

    console.log('\nAll tests completed successfully!');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testEndpoints();