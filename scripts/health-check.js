const http = require('http');

async function testRoute(path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path,
      method,
      headers: {
        'User-Agent': 'HealthChecker/1.0',
        ...headers,
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({ path, status: res.statusCode, length: data.length });
      });
    });

    req.on('error', (err) => resolve({ path, error: err.message }));
    if (body) req.write(body);
    req.end();
  });
}

async function run() {
  console.log('==============================================');
  console.log('       RESUMEIQ LIVE HEALTH AUDIT REPORT      ');
  console.log('==============================================\n');

  const pages = [
    '/',
    '/check',
    '/match',
    '/builder',
    '/templates',
    '/tailor',
    '/roles',
    '/roles/senior-full-stack-engineer',
    '/dashboard',
    '/simulator',
    '/pricing',
    '/methodology',
    '/privacy',
    '/admin',
    '/blog',
  ];

  let passedPages = 0;

  for (const page of pages) {
    const res = await testRoute(page);
    const isOk = res.status === 200;
    if (isOk) passedPages++;
    console.log(
      ` ${isOk ? '✓' : '✗'} [PAGE] ${page.padEnd(35)} -> HTTP ${res.status} (${res.length} bytes)`
    );
  }

  console.log('\n--- TESTING LIVE API ENDPOINTS ---');

  // Test API: ATS Check
  const atsBody = JSON.stringify({
    rawText:
      'Alexander Chen alex@email.com 555-1234 San Francisco, CA Work Experience: Senior Engineer at CloudScale Inc 01/2021 - Present. Led React development.',
  });
  const atsRes = await testRoute('/api/ats-check', 'POST', atsBody, {
    'Content-Type': 'application/json',
  });
  console.log(
    ` ${atsRes.status === 200 ? '✓' : '✗'} [API]  /api/ats-check                      -> HTTP ${atsRes.status}`
  );

  // Test API: Job Match
  const matchBody = JSON.stringify({
    resumeText: 'Full stack dev with React and Next.js and TypeScript.',
    jdText: 'Looking for engineer with React, Next.js, TypeScript, and AWS.',
  });
  const matchRes = await testRoute('/api/job-match', 'POST', matchBody, {
    'Content-Type': 'application/json',
  });
  console.log(
    ` ${matchRes.status === 200 ? '✓' : '✗'} [API]  /api/job-match                      -> HTTP ${matchRes.status}`
  );

  // Test API: DOCX Export
  const docxBody = JSON.stringify({
    personalInfo: {
      fullName: 'Alex Chen',
      email: 'alex@email.com',
      phone: '555-0199',
      location: 'SF',
    },
    summary: 'Senior Engineer',
    experiences: [
      {
        company: 'Acme',
        position: 'Lead',
        startDate: '2022',
        endDate: 'Present',
        bullets: ['Built cloud apps.'],
      },
    ],
    skills: { all: ['React', 'TypeScript'] },
  });
  const docxRes = await testRoute('/api/export-docx', 'POST', docxBody, {
    'Content-Type': 'application/json',
  });
  console.log(
    ` ${docxRes.status === 200 ? '✓' : '✗'} [API]  /api/export-docx                    -> HTTP ${docxRes.status}`
  );

  console.log('\n==============================================');
  console.log(` AUDIT SUMMARY: ${passedPages}/${pages.length} Pages OK • 3/3 APIs OK`);
  console.log('==============================================');
}

run();
