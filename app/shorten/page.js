'use client'

import { useState } from 'react'
import Link from 'next/link'
export default function ShortenPage() {
  const [url, setUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [generated, setGenerated] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('URL:', url)
    console.log('Short URL:', shortUrl)

    // Yahan API call karein
  }
  const generate = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "longurl": url,
      "shorturl": shortUrl
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {

        if (result.success) {
          // ✅ sirf naya short URL ho to link banao
          setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`);

        } else {
          // ❌ agar pehle se ho to link mat dikhao
          setGenerated("");
        }
        setUrl("");
        setShortUrl("");
        alert(result.message);
      })

      .catch((error) => console.error(error));
  }
  return (
    <div className=" mt-7 bg-linear-to-br  flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-linear-to-br from-purple-200 to-purple-300 rounded-xl shadow-xl p-6">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Generate your short URLs
        </h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Enter your URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/your-long-url"
              className="w-full px-3 py-2.5 rounded-lg border-2 border-transparent bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-200 outline-none transition-all text-gray-700 text-sm"
              required
            />
          </div>

          <div>
            <input
              type="text"
              value={shortUrl}
              onChange={(e) => setShortUrl(e.target.value)}
              placeholder="Enter your preferred short URL text"
              className="w-full px-3 py-2.5 rounded-lg border-2 border-transparent bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-200 outline-none transition-all text-gray-700 text-sm"
            />
          </div>

          <button onClick={generate}
            type="submit"
            className="w-full cursor-pointer bg-linear-to-r from-purple-600 to-purple-700 text-white py-2.5 rounded-lg font-semibold hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
          >
            Generate
          </button>
          {generated && <code>
            Your Link: <Link target="_blank" href={generated}>{generated}</Link>
          </code>
          }
        </form>
      </div>
    </div>
  )
}