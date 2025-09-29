import { DataTypes,Model, type Optional } from "sequelize";
 import { sequelize } from "../config/db.js";
import {Address}from './address.js'
 interface UserDetails{
    id:number;
     first_name:string ;
     last_name:string;
     email:string;
     created_at?:Date;
     updated_at?:Date;
 }

 interface UserCreation extends Optional<UserDetails, 'id'>{}

 export class User extends Model <UserDetails, UserCreation>implements UserDetails{

    public id!:number;
    public first_name!: string;
    public last_name!: string;
    public email!: string;
    public created_at?: Date | undefined;
    public updated_at?: Date | undefined;
 }

 User.init(
    {
    id:{ type:DataTypes.INTEGER.UNSIGNED, primaryKey:true, autoIncrement:true},
    first_name:{type:DataTypes.STRING, allowNull:false},
    last_name:{ type:DataTypes.STRING, allowNull:false},
    email:{type:DataTypes.STRING, allowNull:false , unique:true},
    created_at:{type: DataTypes.DATE, defaultValue:DataTypes.NOW},
    updated_at:{ type:DataTypes.DATE, defaultValue:DataTypes.NOW}


 },{
    tableName:'Users',
    sequelize
 }
)


