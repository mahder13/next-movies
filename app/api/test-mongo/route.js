import clientPromise from "@/app/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("nextmovieapp"); 
    const collections = await db.listCollections().toArray();

    return new Response(
      JSON.stringify({
        message: "✅ MongoDB connection successful",
        collections: collections.map((c) => c.name), 
      }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        message: "❌ MongoDB connection failed",
        error: err.message,
      }),
      { status: 500 }
    );
  }
}
