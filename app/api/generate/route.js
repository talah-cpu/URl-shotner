import clientPromise from "@/lib/mongodb";

export async function POST(request) {
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("bitlinks");
    
    const collection = db.collection("url");
    // check if the short url exists
    const existing = await collection.findOne({ "shorturl": body.shorturl });
    if (existing) {
        return Response.json({ success: false, error:true, message: "Short URL already exists!" });
    }
   const result= await collection.insertOne({
        "longurl": body.longurl,
        "shorturl": body.shorturl
    });
    return Response.json({ success: true, error:false, message: "URL generated successfully!" });
}