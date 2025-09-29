import { User } from './user.js';
import { Address } from './address.js';

User.hasMany(Address, { foreignKey: "user_id", as: "addresses" });
Address.belongsTo(User, { foreignKey: "user_id", as: "user" });

export { User, Address };
