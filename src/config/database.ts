import mongoose from "mongoose";

export const connectDatabase = async (): Promise<void> => {
  try {
    const env = process.env.NODE_ENV || "development";

    // Choose URI based on environment
    const uri =
      env === "production"
        ? process.env.MONGODB_URI_PROD
        : process.env.MONGODB_URI_DEV;

    if (!uri) {
      throw new Error(
        `❌ Missing MongoDB URI for environment: ${env}. Please set it in .env file.`
      );
    }

    // ✅ Log environment (without leaking credentials)
    console.log(`🌍 Connecting to ${env === "production" ? "Production" : "Local"} MongoDB`);

    // Connect
    await mongoose.connect(uri);

    console.log(`✅ MongoDB connected successfully (${env})`);
  } catch (error: any) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
