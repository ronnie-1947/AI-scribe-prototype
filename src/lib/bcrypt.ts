import bcrypt from "bcryptjs";

export const saltAndHashPassword = (password: string)=>{
  return bcrypt.hashSync(password, 9)
}

export const comparePassword = (plainTextPass: string, passHash: string): boolean =>{
  return bcrypt.compareSync(plainTextPass, passHash)
}