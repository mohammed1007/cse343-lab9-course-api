# Course management API

Use Node.js 22 and a local MongoDB server on port 27017.
Run npm install, then npm start. The default URL is http://localhost:3000.
MONGODB_URI and PORT override the application defaults.

| Method | Path | Result |
| --- | --- | --- |
| POST | /courses | 201 with the new course |
| GET | /courses | 200 with a list sorted by title |
| GET | /courses/:id | 200 with one course |
| PUT | /courses/:id | 200 with the updated course. Send only fields to change. |
| DELETE | /courses/:id | 204 without a body |

Example POST body (Content-Type application/json)

    {"title":"Express Basics","description":"Build a REST API","instructorName":"Sara Ali","price":450,"category":"Web Development"}

enrolledStudents defaults to 0. Price must be nonnegative and enrollment must be a nonnegative integer.
Missing courses return 404. Invalid fields or malformed IDs return 400.

Run npm test with local MongoDB running. The tests use a separate temporary database,
start the API on an available port, print HTTP exchanges and write results.json on success.
