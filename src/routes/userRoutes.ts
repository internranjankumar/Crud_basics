// import { type FastifyInstance } from "fastify";

// import *as userController from '../controllers/userController.js';


// export default  async function userRoutes(fastify:FastifyInstance){
//     fastify.post('/users', {schema :userCreateSchema}, userController.create);
//     fastify.get('/users', userController.list);
//     fastify.get('/users/:id', userController.getbyid);
//     fastify.put('/users/:id', {schema:userupdateSchema}, userController.update);
//     fastify.delete('/users/:id', userController.remove);
//     fastify.get('./users-with-address', userController.listwithadress);
// }

//  const userCreateSchema={
//      body :{
//         type:'object',
//         required :['first_name','last_name', 'email'],
//         properties:{
//             first_name :{type:'string'},
//             last_name :{type:'string'},
//             email:{type:'string', format:'email'}
//         }

//      }

//  };

//  const userupdateSchema={
//     body:{
//         type: 'object',
//         properties:{
//             first_name:{type:'string'},
//             last_name:{type:'string'},
//               email:{type:'string', format:'email'}
//         }
//     }
//  }

import { type FastifyInstance } from "fastify";
import * as userController from "../controllers/userController.js";

export default async function userRoutes(fastify: FastifyInstance) {
  fastify.post("/users", { schema: userCreateSchema }, userController.create);
  fastify.get("/users", userController.list);
  fastify.get("/users/:id", userController.getbyid);
  fastify.put("/users/:id", { schema: userupdateSchema }, userController.update);
  fastify.delete("/users/:id", userController.remove);

  
  fastify.get("/users-with-address", userController.listwithadress);
}

const userCreateSchema = {
  body: {
    type: "object",
    required: ["first_name", "last_name", "email"],
    properties: {
      first_name: { type: "string" },
      last_name: { type: "string" },
      email: { type: "string", format: "email" },
    },
  },
};

const userupdateSchema = {
  body: {
    type: "object",
    properties: {
      first_name: { type: "string" },
      last_name: { type: "string" },
      email: { type: "string", format: "email" },
    },
  },
};
