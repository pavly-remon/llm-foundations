'use client';

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      setPrompt('');
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if (!data.error) {
        setResponse(prev => [...prev, data.answer]);
      }
    } catch (err) {
      setResponse(['An error occurred']);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className='w-full flex flex-col justify-center items-center'>

        <div id="response" className='w-[70%]'>
          {response.map((res, index) => (
            <p key={index} className="p-2 bg-gray-600 rounded-lg mb-1">{res}</p>
          ))}
        </div>
        {isLoading && <h2>🌀 Loading...</h2>}
        <div className='flex gap-2 justify-center align-center mt-4'>
          <input className="border-solid border-stone-400 border-2" type="text" placeholder="Enter your prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          <button onClick={handleSubmit}>Submit</button>
        </div>
      </main>
    </div>
  );
}
