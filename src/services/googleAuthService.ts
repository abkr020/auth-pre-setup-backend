import fetch from "node-fetch";
import { User } from "../models/userModel";

// 1️⃣ Define interfaces for expected responses
interface GoogleTokenResponse {
  access_token: string;
  id_token: string;
  expires_in: number;
  token_type: string;
  refresh_token?: string;
}

interface GoogleUserInfo {
  sub: string;
  name: string;
  email: string;
  picture: string;
}

export const handleGoogleAuth = async (code: string) => {
  try {
    // 2️⃣ Exchange authorization code for tokens
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) throw new Error("Failed to exchange code for tokens");

    // ✅ Explicitly cast to our interface
    const { access_token, id_token } =
      (await tokenRes.json()) as GoogleTokenResponse;

    // 3️⃣ Fetch Google user info
    const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    if (!userRes.ok) throw new Error("Failed to fetch Google user info");

    // ✅ Explicitly cast again
    const userInfo = (await userRes.json()) as GoogleUserInfo;

    // 4️⃣ Upsert user into MongoDB
    const user = await User.findOneAndUpdate(
      { email: userInfo.email },
      {
        $set: {
          name: userInfo.name,
          picture: userInfo.picture,
          googleId: userInfo.sub,
          provider: "google",
        },
      },
      { new: true, upsert: true }
    );

    return { user, access_token, id_token };
  } catch (error: any) {
    console.error("Google Auth Error:", error.message);
    throw new Error("Authentication failed. Please try again.");
  }
};
