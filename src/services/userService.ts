import { User } from "../models/user.js";

import { Address } from "../models/address.js";

export const createUser= async (payload: any)=>{
    const user =await User.create(payload);
    return user;

}

export const getAllUsers= async()=>{
    return User.findAll();


}

export const getUserbyId = async(id: number)=>{
    return User.findByPk(id);
     
}

export const UpdateUserbyID  = async ( id: number , payload: any )=>{
     const user = await User.findByPk(id);
     if(!user)return null ;
      await user.update(payload);
    return user;
}

export const deleteUserbyId = async ( id:number )=>{
     const user = await User.findByPk(id);
     if(!user)return false ;
      await User.destroy({ where: { id } });
    return true;
}

export const getUserWithAddressses = async()=>{
    return User.findAll(
        {
            include :[{
                model:Address, 
                as:'addresses', attributes:['id', 'street', 'city', 'pincode']
            }]

    }
)
}