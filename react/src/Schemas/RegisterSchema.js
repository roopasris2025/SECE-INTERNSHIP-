import {z} from "zod";

export const RegisterSchema = z.object({ 
    name:z.string()
    .trim()
    .min(2, {message:"Name must be at least 2 characters"})
    .max(50, {message:"Name must be at most 50 characters"}),
    email:z.string()
    .trim()
    .email({message:"Invalid email address"}),
    password:z.string()
    .trim()
    .min(8, {message:"Password must be at least 8 characters"})
    .max(20, {message:"Password must be at most 20 characters"}), 
    
    courses :z
    .enum(["HTML", "CSS", "JAVASCRIPT", "REACT"], {message:"Please select a course"}),
    gender:z.enum(["Male", "Female", "Others"], {message:"Please select a gender"}),
    dept:z.enum(["CSE", "IT", "ECE", "AIML"], {message:"Please select a department"})
}); 