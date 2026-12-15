const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const app = require('./server');
const { once } = require('node:events');

async function run() {
  await mongoose.connect('mongodb://127.0.0.1:27017/lab9_test_' + Date.now());
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const results = [];
  async function request(method, path, expected, body) {
    const response = await fetch(base + path, {
      method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
    const data = response.status === 204 ? null : await response.json();
    const record = { method, path, body, status: response.status, data };
    results.push(record);
    console.log(JSON.stringify(record));
    assert.equal(response.status, expected);
    return data;
  }
  try {
    const sample = { title: 'Express Basics', description: 'Build a REST API',
      instructorName: 'Sara Ali', price: 450, category: 'Web Development' };
    const course = await request('POST', '/courses', 201, sample);
    assert.deepEqual(course, { ...sample, _id: course._id, enrolledStudents: 0 });
    const path = '/courses/' + course._id;
    assert.deepEqual(await request('GET', '/courses', 200), [course]);
    assert.deepEqual(await request('GET', path, 200), course);
    const changes = { price: 350, enrolledStudents: 12 };
    const updated = { ...course, ...changes };
    assert.deepEqual(await request('PUT', path, 200, changes), updated);
    await request('PUT', path, 400, { price: -1 });
    assert.deepEqual(await request('GET', path, 200), updated);
    await request('DELETE', path, 204);
    await request('GET', path, 404);
    assert.deepEqual(await request('GET', '/courses', 200), []);
    await request('POST', '/courses', 400, { title: 'Incomplete' });
    await request('GET', '/courses/invalid', 400);
    console.log(results.length + ' HTTP checks passed');
    require('node:fs').writeFileSync('results.json', JSON.stringify(results, null, 2));
  } finally {
    server.close();
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
