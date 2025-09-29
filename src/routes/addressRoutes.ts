import fastify, { type FastifyInstance } from "fastify";

import *as addressController  from '../controllers/adressController.js';

export default async  function addressRoutes( fastify:FastifyInstance){
    // fastify.post('/addresses', {schema:addresscreteSchema ,})
    fastify.post('/addresses', {schema:addressCreateSchema}, addressController.create);
    fastify.get('/addresses',addressController.list);
    fastify.get ('/addresses/:id', addressController.getbyID);
    fastify.put('/addresses/:id', {schema :addressUpdateSchema}, addressController.update);
    fastify.delete('/addresses/:id', addressController.deleteadd);
    

}

const addressCreateSchema= {
    body:{
         type :'object',
         required:['user_id', 'street', 'city', 'state', 'pincode'],
         properties:{
         user_id :{ type:'number'},
         street:{type:'string'},
         city:{type:'string'},
         state:{type:'string'},
         pincode:{ type:'string'}

    }
}
}
const addressUpdateSchema= {
    body:{
         type :'object',
     
         properties:{
            

        
   
         street:{type:'string'},
         city:{type:'string'},
         state:{type:'string'},
         pincode:{ type:'string'}
         }

    }
}