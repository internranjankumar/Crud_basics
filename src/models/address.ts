import { DataTypes,DATE,Model, type Optional } from "sequelize";
 import { sequelize } from "../config/db.js";

import { User } from  '../models/user.js'

 interface addressattributes{
    id:number ;
    user_id:number ;
    street:string ;
    city: string ;
    state :string ;
    pincode :string ;
    created_at?:Date;
    updated_at?:Date;

 }
 
 interface AddressCreation extends Optional<addressattributes, 'id'>{}

  export class Address extends Model <addressattributes, AddressCreation>implements addressattributes{
  public id!:number ;
  public user_id!: number;
  public street!: string;
  public city!: string;
  public state!: string;
  public pincode!: string;
  public created_at?: Date | undefined;
  public updated_at?: Date | undefined;
  }
  
  Address.init(
    
    {
        id:{type:DataTypes.INTEGER.UNSIGNED, primaryKey:true , autoIncrement:true },
        user_id:{type:DataTypes.INTEGER.UNSIGNED, allowNull:false},
        street:{type:DataTypes.STRING ,allowNull:false},
        city:{type:DataTypes.STRING ,allowNull:false},
        
        state:{type:DataTypes.STRING ,allowNull:false},
        pincode:{type:DataTypes.STRING ,allowNull:false},
        created_at:{type:DataTypes.DATE , defaultValue:DataTypes.NOW},
        updated_at:{type:DataTypes.DATE , defaultValue:DataTypes.NOW}
    }, {
        tableName:'Addresses',
        sequelize
    }

)

// User.hasMany(Address, {foreignKey:'user_id' , as :'addresses'});
// Address.belongsTo(User , {foreignKey:'user_id', as :'user'});