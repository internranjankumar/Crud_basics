import  type{  FastifyReply, FastifyRequest } from "fastify";
import * as addressService from '../services/addressServices.js';

 export const create = async ( request :FastifyRequest, reply :FastifyReply)=>{
    const payload = request.body as any ;

    try {
        const  addr = await addressService.CreateAddress(payload);
        return reply.code(200).send(addr);


    }catch ( err: any ){
        return reply.code(400).send ({error:err.message});
    }
 }

  export  const list= async (request:FastifyRequest, reply :FastifyReply)=>{
    const query = ( request.query as any)||{};
    const addr= await addressService.getALLAddress(query);
    return reply.send( addr);

  

  }
export const getbyID = async (request: FastifyRequest, reply: FastifyReply) => {
  const { id } = request.params as any; 
  const addr = await addressService.getAddressbyID(Number(id));

  if (!addr) {
    return reply.code(404).send({ err: "Address not found" });
  }

  return reply.send(addr);
};

  
  export const update = async ( request:FastifyRequest, reply : FastifyReply)=>{
     const id = Number((request.params as any).id);
    const payload= request.body as any ;
     const updated = await addressService.updateAddressById(id , payload);
     if (!updated)return reply.code (400).send( {err: 'address not found'});
      return reply.send(updated);

  }


  export const deleteadd  = async ( request: FastifyRequest, reply: FastifyReply)=>{
    //  const id = Number((request.body as any ).id);
        const id = Number(( request.params as any).id);

     const deletesignal = await  addressService.deleteaddressbyid(id);
     if (!deletesignal)return reply.code(404).send( {err:'cant be deleted'});
     return reply.code(204).send();
     

  }