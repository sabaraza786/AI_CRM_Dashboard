import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("Database connection engine status: initializing...");

    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI is not defined in your environment variables");
    }

    mongoose.set("strictQuery", true);

    // Completely bypasses host OpenSSL alerts by dropping rigid validation layers
    const conn = await mongoose.connect(uri, {
      tlsAllowInvalidCertificates: true,
      serverSelectionTimeoutMS: 5000,
      family: 4, // Forces IPv4 routing over breaking IPv6 tunnels
    });

    console.log("✅ MongoDB Connected Successfully");
    console.log("Database Instance Name:", conn.connection.name);

    return conn;
  } catch (err) {
    console.error("❌ Full Database Handshake Failure:");
    console.error(err.message || err);
    throw err;
  }
};
