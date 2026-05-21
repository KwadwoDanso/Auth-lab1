# Innovate Inc. Login API

SE 418 — Lab 1: Basic Login System.

## Description
An Express API for user registration and login. Passwords are hashed with bcrypt before storage. On successful login, a signed JSON Web Token (JWT) is issued for stateless authentication.

## Tech
- Node.js
- Express
- MongoDB Atlas
- Mongoose
- bcrypt
- jsonwebtoken
- dotenv


## Setup
1. Clone the repo
2. `npm install`
3. Create `.env` at project root (see `.env.example`)
4. `node server.js`

## Environment Variables
See `.env.example`:
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — any long random string for signing tokens
- `PORT` — server port (default: 3001)


### Register Example
```
POST http://localhost:3001/api/users/register
Body:
{
    "username": "innovateUser",
    "email": "user@innovate.com",
    "password": "securepass123"
}
```
Response: `201` + `{ _id, username, email }` — no password returned.



## Security
- Passwords are hashed with bcrypt using 10 salt rounds via a Mongoose pre-save hook
- Passwords are never returned in API responses
- Login returns a generic "Incorrect email or password." for both wrong password and non-existent email to prevent user enumeration
- JWTs are signed with a secret from `.env` and expire after 2 hours
- `.env` is git-ignored and never committed

## Author
- Kwadwo 

## Acknowledgements
- Per Scholas Auth module
- AI 

## Reflection 
- Sticking point — understanding the pre-save hook:
The isNew || isModified("password") check prevents re-hashing an already-hashed password. Without it, updating a user's email would hash the already-hashed password again, making the original password unusable.
Sticking point — JWT payload decisions:
The payload contains _id, username, and email — enough to identify the user without a database lookup on every request. Sensitive data like the password hash is never included because the JWT payload is only Base64-encoded, not encrypted so anyone with the token can read it.