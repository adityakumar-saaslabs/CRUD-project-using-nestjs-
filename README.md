# User and Task Management API

A robust RESTful API built with NestJS and MongoDB for managing users and tasks. This API provides comprehensive CRUD operations with proper validation, error handling, and TypeScript support.

## 🚀 Features

- **User Management**: Create, read, update, and delete users with role-based access
- **Task Management**: Complete task lifecycle management with priority and status tracking
- **Data Validation**: Comprehensive input validation using class-validator
- **Error Handling**: Proper error handling with meaningful error messages
- **TypeScript**: Full TypeScript support for type safety
- **MongoDB Integration**: Seamless database operations using Mongoose
- **UUID Support**: Unique identifier generation for all entities
- **Environment Configuration**: Flexible environment-based configuration

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Database**: MongoDB with Mongoose ODM
- **Language**: TypeScript
- **Validation**: class-validator & class-transformer
- **Authentication**: Passport.js with JWT
- **Logging**: Winston
- **Package Manager**: pnpm

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- pnpm (recommended) or npm

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-and-task-management-api
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   CONNECT_DB=mongodb://localhost:27017/user-task-management
   
   # Server Configuration
   PORT=3000
   
   # Environment
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or update the `CONNECT_DB` in your `.env` file.

## 🏃‍♂️ Running the Application

### Development Mode
```bash
pnpm run dev
# or
npm run dev
```

### Production Mode
```bash
pnpm run build
pnpm run start:prod
# or
npm run build
npm run start:prod
```

### Debug Mode
```bash
pnpm run start:debug
# or
npm run start:debug
```

## 📚 API Documentation

The API runs on `http://localhost:3000` by default.

### User Endpoints

#### Create User
```http
POST /user
Content-Type: application/json

{
  "username": "john_doe",
  "role": "USER"
}
```

#### Get All Users
```http
GET /user
```

#### Get User by ID
```http
GET /user/{id}
```

#### Update User
```http
PATCH /user/{id}
Content-Type: application/json

{
  "username": "john_updated",
  "role": "ADMIN"
}
```

#### Delete User
```http
DELETE /user/{id}
```

### Task Endpoints

#### Create Task
```http
POST /task
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "assignedTo": "user-uuid-here",
  "status": "OPEN",
  "priority": "HIGH"
}
```

#### Get All Tasks
```http
GET /task
```

#### Get Task by ID
```http
GET /task/{id}
```

#### Update Task
```http
PATCH /task/{id}
Content-Type: application/json

{
  "title": "Updated task title",
  "status": "IN_PROGRESS",
  "priority": "MEDIUM"
}
```

#### Delete Task
```http
DELETE /task/{id}
```

## 📊 Data Models

### User Model
```typescript
{
  id: string;           // UUID
  username: string;     // Required
  role: UserRole;       // USER | ADMIN
  createdAt: Date;     // Auto-generated
  updatedAt: Date;     // Auto-generated
}
```

### Task Model
```typescript
{
  id: string;                    // UUID
  title: string;                 // Required
  description: string;          // Required
  assignedTo: string;           // Required (User UUID)
  status: TaskStatus;           // OPEN | IN_PROGRESS | DONE
  priority: TaskPriority;       // LOW | MEDIUM | HIGH
  createdAt: Date;              // Auto-generated
  updatedAt: Date;              // Auto-generated
}
```

## 🔧 Enums

### UserRole
- `USER`: Standard user role
- `ADMIN`: Administrative user role

### TaskStatus
- `OPEN`: Task is newly created
- `IN_PROGRESS`: Task is currently being worked on
- `DONE`: Task has been completed

### TaskPriority
- `LOW`: Low priority task
- `MEDIUM`: Medium priority task
- `HIGH`: High priority task

## ✅ Validation Rules

### User Validation
- `username`: Required string
- `role`: Required enum (USER | ADMIN)

### Task Validation
- `title`: Required string
- `description`: Required string
- `assignedTo`: Required string (should be valid user UUID)
- `status`: Required enum (OPEN | IN_PROGRESS | DONE)
- `priority`: Required enum (LOW | MEDIUM | HIGH)

## 🚨 Error Handling

The API provides comprehensive error handling:

- **400 Bad Request**: Invalid input data or validation errors
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side errors

### Example Error Response
```json
{
  "statusCode": 404,
  "message": "user with abc-123 was not found !",
  "error": "Not Found"
}
```

## 🧪 Testing

### Run Tests
```bash
pnpm run test
# or
npm run test
```

### Run Tests in Watch Mode
```bash
pnpm run test:watch
# or
npm run test:watch
```

### Run E2E Tests
```bash
pnpm run test:e2e
# or
npm run test:e2e
```

### Generate Coverage Report
```bash
pnpm run test:cov
# or
npm run test:cov
```

## 🔍 Code Quality

### Linting
```bash
pnpm run lint
# or
npm run lint
```

### Formatting
```bash
pnpm run format
# or
npm run format
```

## 📁 Project Structure

```
src/
├── common/
│   └── enums.ts              # Application enums
├── user/
│   ├── dto/
│   │   ├── userCreate.dto.ts # User creation DTO
│   │   └── userUpdate.dto.ts # User update DTO
│   ├── user.controller.ts    # User endpoints
│   ├── user.module.ts        # User module
│   ├── user.schema.ts        # User MongoDB schema
│   └── user.service.ts       # User business logic
├── task/
│   ├── dto/
│   │   ├── createTask.dto.ts # Task creation DTO
│   │   └── updateTask.dto.ts # Task update DTO
│   ├── task.controller.ts    # Task endpoints
│   ├── task.module.ts        # Task module
│   ├── task.schema.ts        # Task MongoDB schema
│   └── task.service.ts       # Task business logic
├── app.controller.ts         # Root controller
├── app.module.ts            # Root module
├── app.service.ts           # Root service
├── const.ts                 # Environment constants
└── main.ts                  # Application entry point
```

## 🔐 Security Features

- **Input Validation**: All inputs are validated using class-validator
- **UUID Validation**: All ID parameters are validated as UUIDs
- **Error Sanitization**: Sensitive information is not exposed in error messages
- **Type Safety**: Full TypeScript support prevents runtime errors

## 🚀 Deployment

### Docker (Optional)
```bash
# Build Docker image
docker build -t user-task-api .

# Run container
docker run -p 3000:3000 user-task-api
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
CONNECT_DB=mongodb://your-production-db-url
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the UNLICENSED License.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the error messages in the API responses
2. Verify your MongoDB connection
3. Ensure all required environment variables are set
4. Check the validation rules for your input data

## 🔄 Version History

- **v0.0.1**: Initial release with basic CRUD operations for users and tasks

---

**Happy Coding! 🎉**# CRUD-project-using-nestjs-
