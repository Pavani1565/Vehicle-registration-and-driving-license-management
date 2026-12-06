import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
export interface AuthRequest extends Request { user?: { id:string; role:'CITIZEN'|'ADMIN'; email:string } }
export async function authenticate(req:AuthRequest,res:Response,next:NextFunction){
 try { const h=req.headers.authorization; if(!h?.startsWith('Bearer ')) return res.status(401).json({message:'Authentication required'}); const secret=process.env.JWT_SECRET; if(!secret) throw new Error('JWT_SECRET is not configured'); const p=jwt.verify(h.slice(7),secret) as {id:string}; const user=await prisma.user.findUnique({where:{id:p.id},select:{id:true,role:true,email:true,isActive:true}}); if(!user||!user.isActive) return res.status(401).json({message:'Invalid or inactive account'}); req.user={id:user.id,role:user.role,email:user.email}; next(); } catch { return res.status(401).json({message:'Invalid or expired token'}); }
}
export function allow(...roles:Array<'CITIZEN'|'ADMIN'>){return (req:AuthRequest,res:Response,next:NextFunction)=>{if(!req.user||!roles.includes(req.user.role))return res.status(403).json({message:'You do not have permission to access this resource'});next();};}
