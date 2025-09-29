import { Address } from "../models/address.js";

export const CreateAddress = async( payload:any)=>{
    const addr= await Address.create(payload);
    return addr;

}

export const getALLAddress= async ( filter :any)=>{
    const where : any ={};
    if (filter.pincode) where.pincode=filter.pincode;
    return Address.findAll({where});
}

export const getAddressbyID=async(id:number)=>{
    return Address.findByPk(id);
}

export const updateAddressById= async(id:number , payload:any)=>{
    const addr=await Address.findByPk(id);
    if(!addr) return false;
    await addr.update(payload);
    return addr;

}

 export const deleteaddressbyid=async(id:number)=>{
    const addr= await Address.findByPk(id);
    if (!addr)return false;
     await addr.destroy();
     return true;

    

 };


