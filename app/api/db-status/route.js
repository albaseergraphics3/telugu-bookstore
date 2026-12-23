import { connectDB } from "@/lib/mongodb";

export async function GET() {
  try {
    await connectDB();
    return Response.json({
      active: true,
      message: "MongoDB connected"
    });
  } catch (error) {
    console.error("MongoDB Status:", error.message);
    return Response.json({
        active: false,
        message: "MongoDB is inactive or unavailable"
      },{ status: 503 }
    );
  }
}