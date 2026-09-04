import type { Request, Response } from "express";
import type { AuthenticatedRequest } from "../types/authTypes.js";
export const githubCallback =  (req: AuthenticatedRequest, res: Response) => {
    console.log("User:", req.user?.id);
}

