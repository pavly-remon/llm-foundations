export async function POST(req: Request) {
    const { prompt } = await req.json();
    if (typeof prompt !== 'string' || !prompt.trim()) {
        return Response.json({
            error: 'Enter a prompt'
        }, {
            status: 400
        })
    }
    try {
        const res = await fetch('http://127.0.0.1:11434/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'qwen3:1.7b',
                messages: [{ role: 'user', content: prompt }],
                stream: false,
                think: false,
                options: {
                    temprature: 0.3
                }
            })
        })

        if (!res.ok) throw Error();

        const data = await res.json()

        return Response.json({
            answer: data.message.content,
            inputToken: data.prompt_eval_count,
            outputTokens: data.eval_count,
            ms: Math.round(data.total_duration / 1e6)
        })

    } catch {
        return Response.json(
            { error: 'Start Ollama and check ollama list' },
            { status: 503 })
    }
}