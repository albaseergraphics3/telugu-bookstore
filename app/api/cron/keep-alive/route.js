import { connectDB } from "@/lib/mongodb";
import mongoose from "mongoose";

export async function GET(request) {
  const authHeader = request.headers.get("authorization");

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ success: false }, { status: 401 });
  }

  try {
    await connectDB();
    await mongoose.connection.db.command({ ping: 1 });
    return Response.json({
      success: true,
      message: "MongoDB connection maintained",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      { success: false, message: "MongoDB connection failed" },
      { status: 500 }
    );
  }
}