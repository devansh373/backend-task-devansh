# NestJS + PostgreSQL Authentication System

## Project Overview
This project is a **user authentication system** built with **NestJS** and **PostgreSQL**. It allows users to register, log in, and receive JWT access tokens. Passwords are hashed securely using **bcrypt**.

**Key Features:**
- User Registration with password hashing
- User Login with JWT-based authentication
- PostgreSQL integration using **TypeORM**
- Error handling for duplicate users and invalid login

**Tech Stack:**
- Backend: NestJS (Node.js, TypeScript)
- Database: PostgreSQL
- ORM: TypeORM
- Authentication: JWT
- Password Security: bcrypt

---

## Prerequisites
- Node.js >= 18
- npm or yarn
- PostgreSQL installed or running via Docker
- Git

Optional:
- Postman (API testing)
- pgAdmin (GUI for Postgres)

---

## Installation & Setup

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd <project-folder>
```

### Step 2: Install Dependencies
```bash
npm install
# or
yarn install
```

### Step 3: Configure Environment Variables
Create a `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=yourdatabase

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=3600s
```

### Step 4: Run PostgreSQL
**Option A: Local installation**
Make sure Postgres is running and the database exists.

**Option B: Using Docker**
```bash
docker run --name nest-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=yourpassword -e POSTGRES_DB=yourdatabase -p 5432:5432 -d postgres
```

### Step 5: Run Migrations / Synchronize Database
In `app.module.ts`:
```ts
TypeOrmModule.forRoot({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: +process.env.DB_PORT,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User],
  synchronize: true, 
})
```

---

## Project Structure
```
src/
├─ auth/
│  ├─ auth.controller.ts
│  ├─ auth.service.ts
│  ├─ auth.module.ts
│  └─ dto/
│     ├─ login.dto.ts
│     └─ register.dto.ts
├─ user/
│  ├─ user.entity.ts
│  ├─ user.module.ts
│  └─ user.service.ts
├─ main.ts
├─ app.module.ts
```

---

## API Endpoints

### Register User
```
POST /auth/register
Body:
{
  "username": "devansh",
  "email": "devansh@example.com",
  "password": "yourpassword"
}
Response:
{
  "message": "User registered successfully",
  "user": { "id": 1, "username": "devansh", "email": "devansh@example.com" }
}
```

### Login User
```
POST /auth/login
Body:
{
  "email": "devansh@example.com",
  "password": "yourpassword"
}
Response:
{
  "access_token": "<JWT_TOKEN>"
}
```

### Protected Route Example
```
GET /profile
Header:
Authorization: Bearer <JWT_TOKEN>
Response:
{
  "id": 1,
  "username": "devansh",
  "email": "devansh@example.com"
}
```

---

## Running the Project
```bash
# development mode
npm run start:dev
# production mode
npm run start:prod
```
Server runs at `http://localhost:3000`.

---

## Notes
- Passwords are hashed using bcrypt (salt rounds = 10)
- `synchronize: true` auto-creates tables (dev only)
- Duplicate emails throw `ConflictException`
- Keep JWT secret safe in production

