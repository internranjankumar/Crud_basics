CRUD Operations API – Node.js + MySQL

Overview
The purpose of this project is to help interns learn and implement backend API development using Node.js (TypeScript + Fastify framework) and MySQL as the database. The APIs will cover basic CRUD operations (Create, Read, Update, Delete) on two resources (Users and Addresses), with ORM-based database interactions.


1. Objectives
Build a simple but production-style backend application.


Implement CRUD APIs with request/response validation.


Use TypeScript for type safety.


Store and retrieve data from MySQL database using ORM (Sequelize or Knex with ORM mode).


Write clean, maintainable code with proper folder structure.


Add basic API documentation.


Introduce relational mapping between User and Address.



2. Scope
Entities
Users


id (INT, Primary Key, Auto Increment)


first_name (VARCHAR)


last_name (VARCHAR)


email (VARCHAR, unique)


created_at (TIMESTAMP, default: current timestamp)


updated_at (TIMESTAMP, default: current timestamp on update)


Addresses


id (INT, Primary Key, Auto Increment)


user_id (INT, Foreign Key → Users.id)


street (VARCHAR)


city (VARCHAR)


state (VARCHAR)


pincode (VARCHAR)


created_at (TIMESTAMP, default: current timestamp)


updated_at (TIMESTAMP, default: current timestamp on update)


Relationships
One-to-Many: A User can have multiple Addresses.



3. Functional Requirements
CRUD APIs
Users
Create User: POST /users


Get All Users: GET /users


Get User by ID: GET /users/:id


Update User: PUT /users/:id


Delete User: DELETE /users/:id


Addresses
Create Address: POST /addresses


Get All Addresses: GET /addresses


Get Address by ID: GET /addresses/:id


Update Address: PUT /addresses/:id


Delete Address: DELETE /addresses/:id


Aggregate APIs
List all Users with Addresses (nested in response):
 GET /users-with-addresses

 [
  {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "addresses": [
      { "id": 10, "street": "123 Main St", "city": "Pune", "pincode": "411001" }
    ]
  }
]


List all Addresses (with optional filter by pincode):
 GET /addresses?pincode=411001


4. Non-Functional Requirements
Code in TypeScript.


Use the Fastify framework.


Use ORM (Sequelize / TypeORM) → strictly no raw queries.


Follow RESTful API standards.


Error handling & validation with proper HTTP status codes.


Use dot-env for environment configs.


Logging (Fastify logger).


Basic documentation (OpenAPI/Swagger).


5. Technical Requirements
Node.js: v18+


Database: MySQL 8+


Libraries: fastify, sequelize/typeorm, dotenv, typescript, ts-node-dev


ORM must handle migrations and model definitions.


6. Project Structure
src/
├── controllers/   # Request handling
├── routes/        # API route definitions
├── services/      # Business logic
├── models/        # DB models/schema (User, Address + associations)
├── config/        # DB + app config
├── utils/         # Helper functions
├── index.ts       # App entry point

7. Success Metrics
All CRUD APIs working with validations & error handling.


Users and Addresses properly linked via ORM associations.


Aggregate APIs return nested JSON responses.


Filtering by pincode works in GET /addresses.


Database connected successfully.


APIs tested via Postman.


Code modular and reviewed.


Interns understand ORM associations and extending functionality.


8. Deliverables
Working Node.js project in GitHub repository. 


Bonus points if you can deploy the project on Render or Vercel. 


SQL script to create Users and Addresses tables.


API Documentation (README or Swagger).


Postman Collection
