# Playschool Management API Documentation

## Base URL
`http://localhost:5000`

## Authentication
Currently no authentication is implemented. Add JWT middleware as needed.

## Dashboard Endpoints

### Get Dashboard Statistics
```
GET /api/dashboard/stats
```

**Response:**
```json
{
  "faculties": 3,
  "students": 1,
  "newcomers": 1,
  "parentsQueries": 0,
  "message": "Database not connected - showing default values" // Only when DB is not connected
}
```

## Faculty Management

### Get All Faculties
```
GET /api/faculty
```

### Get Single Faculty
```
GET /api/faculty/:id
```

### Create Faculty
```
POST /api/faculty
Content-Type: multipart/form-data

Body:
- name (string, required)
- email (string, required, unique)
- phone (string, required)
- position (string, required)
- department (string, required)
- qualification (string, required)
- experience (number, required)
- bio (string, optional)
- image (file, optional)
```

### Update Faculty
```
PUT /api/faculty/:id
Content-Type: multipart/form-data

Same fields as create faculty
```

### Delete Faculty (Soft Delete)
```
DELETE /api/faculty/:id
```

## Student Management

### Get All Students
```
GET /api/students
Query Parameters:
- class: Filter by class
- isNewcomer: Filter by newcomer status (true/false)
```

### Get Single Student
```
GET /api/students/:id
```

### Create Student
```
POST /api/students
Content-Type: multipart/form-data

Body:
- name (string, required)
- email (string, required, unique)
- phone (string, required)
- dateOfBirth (date, required)
- gender (string, required: Male/Female/Other)
- address[street] (string, optional)
- address[city] (string, optional)
- address[state] (string, optional)
- address[pincode] (string, optional)
- parentName (string, required)
- parentPhone (string, required)
- parentEmail (string, required)
- class (string, required)
- section (string, optional)
- rollNumber (string, required, unique)
- fees[admissionFee] (number, required)
- fees[monthlyFee] (number, required)
- fees[paidAmount] (number, optional)
- image (file, optional)
```

### Update Student
```
PUT /api/students/:id
Content-Type: multipart/form-data

Same fields as create student
```

### Delete Student (Soft Delete)
```
DELETE /api/students/:id
```

### Update Fee Payment
```
PATCH /api/students/:id/fee-payment
Content-Type: application/json

Body:
{
  "amount": 1000
}
```

## Contact Management

### Get All Contact Queries
```
GET /api/contact
Query Parameters:
- status: Filter by status (Pending/In Progress/Resolved/Closed)
- priority: Filter by priority (Low/Medium/High/Urgent)
- queryType: Filter by type (Admission/General/Complaint/Suggestion/Other)
```

### Get Single Contact Query
```
GET /api/contact/:id
```

### Create Contact Query
```
POST /api/contact
Content-Type: application/json

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "subject": "Admission Query",
  "message": "I want to know about admission process",
  "queryType": "Admission",
  "priority": "Medium"
}
```

### Update Contact Query
```
PUT /api/contact/:id
Content-Type: application/json

Body: Same fields as create, plus:
- status (string)
- response (string)
- assignedTo (string)
```

### Delete Contact Query (Soft Delete)
```
DELETE /api/contact/:id
```

### Update Contact Query Status
```
PATCH /api/contact/:id/status
Content-Type: application/json

Body:
{
  "status": "Resolved",
  "response": "Your query has been resolved",
  "assignedTo": "Admin"
}
```

### Get Contact Statistics
```
GET /api/contact/stats/summary
```

## File Uploads

- Faculty images are stored in `/uploads/faculty/`
- Student images are stored in `/uploads/students/`
- Images are accessible via `http://localhost:5000/uploads/faculty/filename.jpg`

## Error Responses

All endpoints return consistent error responses:

```json
{
  "message": "Error description"
}
```

## Database Connection

The server will continue running even if MongoDB Atlas connection fails. When database is not connected:
- Dashboard stats return default values (0) with a message
- CRUD operations will return database errors
- Check server console for connection status

## Frontend Integration

To integrate with your React frontend:

1. Use `fetch()` or `axios` to make API calls
2. Handle CORS is already configured
3. Use FormData for file uploads
4. Handle loading states and error messages appropriately

Example fetch call:
```javascript
// Get dashboard stats
const response = await fetch('http://localhost:5000/api/dashboard/stats');
const stats = await response.json();

// Create faculty with image
const formData = new FormData();
formData.append('name', 'John Doe');
formData.append('email', 'john@school.com');
formData.append('image', fileInput.files[0]);

const response = await fetch('http://localhost:5000/api/faculty', {
  method: 'POST',
  body: formData
});
```
