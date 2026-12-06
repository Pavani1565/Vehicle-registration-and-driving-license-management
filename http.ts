import type { Response } from 'express';
export function fail(res:Response,error:unknown){ const message=error instanceof Error?error.message:'Unexpected server error'; console.error(error); return res.status(400).json({message}); }
export const tracking=()=>`VR-${new Date().getFullYear()}-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
