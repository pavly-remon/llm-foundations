import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string[]>([]);
  const handleSubmit = async () => {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if (data.error) {
        setResponse([data.error]);
      } else {
        setResponse([data.answer]);
      }
    } catch (err) {
      setResponse(['An error occurred']);
    }
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <input type="text" placeholder="Enter your prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
        <button onClick={handleSubmit}>Submit</button>
        <div id="response">
          {response.map((res, index) => (
            <p key={index}>{res}</p>
          ))}
        </div>
      </main>
    </div>
  );
}
