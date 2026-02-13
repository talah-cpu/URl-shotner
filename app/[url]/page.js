import {redirect} from 'next/navigation'
import clientPromise from '@/lib/mongodb'
export default async function Page({ params }) {
    const url =(await params).url
    const client = await clientPromise;
        const db = client.db("bitlinks");
        const collection = db.collection("url");


        const existing = await collection.findOne({ "shorturl": url });
    if (existing) {
       redirect (existing.longurl);
    }
else{
    redirect(`${process.env.NEXT_PUBLIC_BASE_URL}`);
}
    return <div>My post: {url}</div>
       
    
}