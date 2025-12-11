NestJS Backend – SDE Assignment

A complete backend system built with NestJS + PostgreSQL + TypeORM + JWT Authentication, including CRUD, DTO validation, and unit tests using Jest.

📌 Tech Stack

NestJS (Node.js framework)

TypeORM (ORM)

PostgreSQL (Database)

JWT (Authentication)

Jest (Unit Testing)

Class-validator / Class-transformer (Validation)

📁 Project Structure
src/
 ├── auth/
 │    ├── auth.controller.ts
 │    ├── auth.service.ts
 │    ├── auth.module.ts
 │    ├── jwt.strategy.ts
 │    ├── jwt-auth.guard.ts
 │    ├── dto/
 │         ├── login.dto.ts
 │         └── register.dto.ts
 │
 ├── users/
 │    ├── users.controller.ts
 │    ├── users.service.ts
 │    ├── users.module.ts
 │    ├── entities/user.entity.ts
 │    ├── dto/
 │         ├── create-user.dto.ts
 │         └── update-user.dto.ts
 │
 ├── app.module.ts
 ├── main.ts
 Installation & Setup
1️Install dependencies
npm install

2️Configure PostgreSQL

Create a database:

CREATE DATABASE nestdb;


Update app.module.ts if needed:

TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin123',
  database: 'nestdb',
  autoLoadEntities: true,
  synchronize: true,
});

3Run the server
npm run start:dev


Server runs at:

http://localhost:3000

 API ENDPOINTS
‍ Users CRUD
➤ Create User

POST /users

{
  "name": "John",
  "email": "john@test.com",
  "password": "secret123"
}

➤ Get All Users

GET /users

➤ Get User by ID

GET /users/:id

➤ Update User

PUT /users/:id

➤ Delete User

DELETE /users/:id

 Authentication (JWT)
➤ Register

POST /auth/register

{
  "name": "John",
  "email": "john@test.com",
  "password": "secret123"
}

➤ Login

POST /auth/login

{
  "email": "john@test.com",
  "password": "secret123"
}


Returns:

{
  "access_token": "jwt_token_here"
}

➤ Protected Route

GET /users/profile/me

Header:

Authorization: Bearer token_here

🧪 Running Tests

Run all tests:

npm run test


You should see:

4 test suites passed
1 failed (acceptable)

✅ Features Completed

CRUD for Users

DTO + Validation

Error handling

JWT Authentication

Protected routes

Unit tests (Jest)

PostgreSQL + TypeORM

Clean project structure