

// import Fastify from "fastify";
// import { syncDatabase } from "./config/db.js";
// import dotenv from "dotenv";
// import userRoutes from "./routes/userRoutes.js";
// import addressRoutes from "./routes/addressRoutes.js";
// import "./models/user.js";
// import "./models/address.js";
// import "./models/index.js";
// import fastifySwagger  from "fastify-swagger";

// dotenv.config();

// const app = Fastify({ logger: true });


// app.register(userRoutes, { prefix: '/api' });
// app.register(addressRoutes, { prefix: '/api' });


// const start = async () => {
//   try {
//     await syncDatabase(); // sync Sequelize models with DB
//     console.log("Database connected and synced");

//     await app.listen({ port: 3000, host: "0.0.0.0" });
//     console.log("Server running on http://localhost:3000");
//   } catch (err) {
//     console.error("Error starting server:", err);
//     process.exit(1);
//   }
// };

// start();



import Fastify from "fastify";
import { syncDatabase } from "./config/db.js";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import addressRoutes from "./routes/addressRoutes.js";
import "./models/user.js";
import "./models/address.js";
import "./models/index.js";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";

dotenv.config();

const app = Fastify({ logger: true });


await app.register(swagger, {
  openapi: {
    info: {
      title: "CRUD Basics API",
      description: "API documentation for Users and Addresses",
      version: "1.0.0",
    },
  },
});

await app.register(swaggerUi, {
  routePrefix: "/docs", 
  uiConfig: {
    docExpansion: "list",
    deepLinking: false,
  },
});


app.register(userRoutes, { prefix: "/api" });
app.register(addressRoutes, { prefix: "/api" });

const start = async () => {
  try {
    await syncDatabase(); 
    console.log("Database connected and synced");

    await app.listen({ port: 3000, host: "0.0.0.0" });
    console.log("Server running on http://localhost:3000");
    console.log("Swagger docs available at http://localhost:3000/docs");
  } catch (err) {
    console.error("Error starting server:", err);
    process.exit(1);
  }
};

start();
