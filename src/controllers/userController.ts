import  type{  FastifyReply, FastifyRequest } from "fastify";
import * as userService from '../services/userService.js';


export const create = async( request:FastifyRequest, reply:FastifyReply)=>{
    const payload  = request.body as any;
    try {
      const user = await userService.createUser(payload);
        return reply.code(201).send(user);

        
    }catch(err:any){
        return reply.code(400).send({error:err.message})

    }
}

export const list = async( _request :FastifyRequest, reply:FastifyReply)=>{
    const users= await  userService.getAllUsers();
    return reply.send(users);
}

export const getbyid = async( request:FastifyRequest, reply :FastifyReply )=>{
    const id= Number((request.params as any).id);
    const user= await userService.getUserbyId(id);
    if(!user) return reply.code(404).send({ error:'User not found'});
    return reply.send(user);

}

export const update= async ( request:FastifyRequest , reply:FastifyReply)=>{
     const id = Number (( request.params as any).id);
      const payload= request.body as any;
      const update = await userService.UpdateUserbyID(id , payload);

      if(!update) return reply.code(404).send({error:'User not found'});
      return reply.send( update);

}

export const remove = async ( request: FastifyRequest , reply : FastifyReply)=>{
    const id = Number(( request.params as any).id);
    const deleteuser= await userService.deleteUserbyId(id);
    if(!deleteuser)return reply.code(404).send({error:'user doesnt exist '});
    return reply.code(200).send({message: "user deleted sucessfully"});
}

 export const listwithadress= async( _request:FastifyRequest , reply: FastifyReply)=>{
     const data = await userService.getUserWithAddressses();
     return reply.send(data);
 }