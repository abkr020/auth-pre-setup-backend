import { Request, Response } from "express";
import { handleGoogleAuth } from "../services/googleAuthService";

export const googleAuth = async (req: Request, res: Response): Promise<void> => {
  const { code } = req.body;

  if (!code) {
    res.status(400).json({ error: "Missing authorization code" });
    return;
  }

  try {
    const { user, access_token, id_token } = await handleGoogleAuth(code);
    res.status(200).json({
      success: true,
      user,
      tokens: { access_token, id_token },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || "Google authentication failed",
    });
  }
};
