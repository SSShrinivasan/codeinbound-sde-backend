**NestJS Backend — SDE Assignment**

A complete backend system built with NestJS, PostgreSQL, TypeORM, JWT Authentication, and Jest unit tests.
This project demonstrates production-ready backend development techniques, including:

✔ CRUD operations

✔ DTO validation

✔ Authentication & Authorization

✔ Protected routes

✔ Clean architecture

✔ Unit testing

**Tech Stack**

- NestJS (Node.js framework)
- TypeORM (ORM)
- PostgreSQL (Database)
- JWT (Authentication)
- Jest (Unit Testing)
- bcrypt (Password hashing)
- class-validator / class-transformer (Validation)

 📁 Project Structure

```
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
 │    ├── entities/
 │    │     └── user.entity.ts
 │    ├── dto/
 │         ├── create-user.dto.ts
 │         └── update-user.dto.ts
 │
 ├── app.module.ts
 ├── main.ts
```
⚙️ Installation & Setup
1️⃣ Install dependencies
```
npm install
```
2️⃣ Configure PostgreSQL
```
Create a database:
CREATE DATABASE nestdb;
```

Update DB config in app.module.ts if needed:
```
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
```

3️⃣ Run the server
```
npm run start:dev
```

Server is available at:
```
http://localhost:3000
```

🔐 Authentication (JWT)
➤ Register

POST /auth/register
```

Body:
```
{
  "name": "John Doe",
  "email": "john@test.com",
  "password": "secret123"
}
```

#### ➤ Login
```
POST /auth/login
```

Body:
```
{
  "email": "john@test.com",
  "password": "secret123"
}
```

Response:
```
{
  "access_token": "YOUR_JWT_TOKEN"
}
```

#### ➤ Protected Route
```
GET /users/profile/me
```

Headers:
```
Authorization: Bearer <JWT_TOKEN>
```

Response:
```
{
  "userId": 1,
  "email": "john@test.com"
}
```



