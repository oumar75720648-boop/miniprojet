import {z} from "zod";


export type loginDto = z.infer< typeof loginSchema>;

export const loginSchema = z.object({
    email:z.string(),
    password:z.string() ,
    module:z.string(),
})