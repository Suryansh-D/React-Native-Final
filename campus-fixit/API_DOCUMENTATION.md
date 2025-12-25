# API Documentation - Campus FixIt

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /auth/register`

**Description:** Create a new user account

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "studentId": "STU001" // Optional
}
```

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters
- `studentId`: Optional string

**Error Responses:**

400 Bad Request - Validation Error:
```json
{
  "errors": [
    {
      "msg": "Please enter a valid email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

400 Bad Request - User Already Exists:
```json
{
  "message": "User already exists"
}
```

---

### 2. Login User

**Endpoint:** `POST /auth/login`

**Description:** Authenticate user and receive JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**

401 Unauthorized - Invalid Credentials:
```json
{
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User

**Endpoint:** `GET /auth/me`

**Description:** Get current authenticated user's information

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student"
}
```

**Error Responses:**

401 Unauthorized:
```json
{
  "message": "Not authorized, no token"
}
```

---

## Issue Endpoints

### 1. Create Issue

**Endpoint:** `POST /issues`

**Description:** Report a new campus issue

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
- `title` (required): String, max 100 characters
- `description` (required): String, max 500 characters
- `category` (required): Enum ["Electrical", "Water", "Internet", "Infrastructure"]
- `location` (optional): String
- `photo` (optional): File (image), max 5MB

**Example using cURL:**
```bash
curl -X POST http://localhost:5000/api/issues \
  -H "Authorization: Bearer <token>" \
  -F "title=Broken AC in Room 101" \
  -F "description=The air conditioner is not working" \
  -F "category=Electrical" \
  -F "location=Building A, Room 101" \
  -F "photo=@/path/to/image.jpg"
```

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Broken AC in Room 101",
  "description": "The air conditioner is not working",
  "category": "Electrical",
  "status": "Open",
  "location": "Building A, Room 101",
  "photo": "issue-1234567890-123456789.jpg",
  "remarks": "",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Validation Rules:**
- `title`: Required, non-empty, max 100 chars
- `description`: Required, non-empty, max 500 chars
- `category`: Must be one of the valid categories
- `photo`: Must be .jpg, .jpeg, or .png, max 5MB

**Error Responses:**

400 Bad Request:
```json
{
  "errors": [
    {
      "msg": "Title is required",
      "param": "title"
    }
  ]
}
```

---

### 2. Get All Issues

**Endpoint:** `GET /issues`

**Description:** Retrieve issues with optional filters

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `category` (optional): Filter by category ["All", "Electrical", "Water", "Internet", "Infrastructure"]
- `status` (optional): Filter by status ["All", "Open", "In Progress", "Resolved"]
- `myIssues` (optional): Boolean ("true"/"false") - Show only user's issues

**Example Requests:**
```
GET /api/issues
GET /api/issues?category=Electrical
GET /api/issues?status=Open
GET /api/issues?myIssues=true
GET /api/issues?category=Water&status=In Progress
```

**Response (200 OK):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Broken AC in Room 101",
    "description": "The air conditioner is not working",
    "category": "Electrical",
    "status": "Open",
    "location": "Building A, Room 101",
    "photo": "issue-1234567890-123456789.jpg",
    "remarks": "",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
  // ... more issues
]
```

---

### 3. Get Single Issue

**Endpoint:** `GET /issues/:id`

**Description:** Get detailed information about a specific issue

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Broken AC in Room 101",
  "description": "The air conditioner is not working",
  "category": "Electrical",
  "status": "In Progress",
  "location": "Building A, Room 101",
  "photo": "issue-1234567890-123456789.jpg",
  "remarks": "Technician assigned, will be fixed by tomorrow",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T15:45:00.000Z"
}
```

**Error Responses:**

404 Not Found:
```json
{
  "message": "Issue not found"
}
```

---

### 4. Update Issue

**Endpoint:** `PUT /issues/:id`

**Description:** Update issue status and remarks (Admin or issue owner)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "In Progress",
  "remarks": "Technician assigned, will be fixed by tomorrow"
}
```

**Authorization:**
- Admin can update any issue
- Regular user can only update their own issues

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Broken AC in Room 101",
  "description": "The air conditioner is not working",
  "category": "Electrical",
  "status": "In Progress",
  "location": "Building A, Room 101",
  "photo": "issue-1234567890-123456789.jpg",
  "remarks": "Technician assigned, will be fixed by tomorrow",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T15:45:00.000Z"
}
```

**Error Responses:**

403 Forbidden:
```json
{
  "message": "Not authorized to update this issue"
}
```

404 Not Found:
```json
{
  "message": "Issue not found"
}
```

---

### 5. Delete Issue

**Endpoint:** `DELETE /issues/:id`

**Description:** Delete an issue (Admin or issue owner)

**Headers:**
```
Authorization: Bearer <token>
```

**Authorization:**
- Admin can delete any issue
- Regular user can only delete their own issues

**Response (200 OK):**
```json
{
  "message": "Issue removed"
}
```

**Error Responses:**

403 Forbidden:
```json
{
  "message": "Not authorized to delete this issue"
}
```

404 Not Found:
```json
{
  "message": "Issue not found"
}
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Validation error or invalid input |
| 401 | Unauthorized - Authentication required or failed |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

---

## Error Response Format

All errors follow this format:

```json
{
  "message": "Error description",
  "error": "Detailed error message (development mode only)"
}
```

Or for validation errors:

```json
{
  "errors": [
    {
      "msg": "Error message",
      "param": "field_name",
      "location": "body"
    }
  ]
}
```

---

## Image Access

Uploaded images are accessible at:
```
http://localhost:5000/uploads/<filename>
```

Example:
```
http://localhost:5000/uploads/issue-1234567890-123456789.jpg
```

---

## Testing with Postman

### 1. Import Collection

Create a new collection in Postman with these requests.

### 2. Set Environment Variables

- `base_url`: `http://localhost:5000/api`
- `token`: (Will be set after login)

### 3. Sample Test Flow

1. **Register User:**
   - POST `{{base_url}}/auth/register`
   - Save token from response

2. **Login:**
   - POST `{{base_url}}/auth/login`
   - Save token from response

3. **Get Current User:**
   - GET `{{base_url}}/auth/me`
   - Headers: `Authorization: Bearer {{token}}`

4. **Create Issue:**
   - POST `{{base_url}}/issues`
   - Headers: `Authorization: Bearer {{token}}`
   - Body: form-data with issue details

5. **Get All Issues:**
   - GET `{{base_url}}/issues`
   - Headers: `Authorization: Bearer {{token}}`

6. **Update Issue:**
   - PUT `{{base_url}}/issues/<issue_id>`
   - Headers: `Authorization: Bearer {{token}}`
   - Body: JSON with status/remarks

7. **Delete Issue:**
   - DELETE `{{base_url}}/issues/<issue_id>`
   - Headers: `Authorization: Bearer {{token}}`

---

## Rate Limiting

Currently, there are no rate limits implemented. For production, consider adding rate limiting middleware.

---

## CORS

CORS is enabled for all origins in development. Update CORS settings for production deployment.

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- File uploads are stored in the `backend/uploads/` directory
- Maximum file upload size is 5MB
- Supported image formats: JPG, JPEG, PNG
- JWT tokens expire after 30 days
