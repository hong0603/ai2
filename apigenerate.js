export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Only POST allowed" });
    }

    const { story, lang } = req.body;

    try {
        const prompt = lang === "ko"
            ? `유튜브 쇼츠 대본 만들어줘: ${story}`
            : `Create a YouTube Shorts script: ${story}`;

        const response = await fetch(
            "https://api-inference.huggingface.co/models/google/flan-t5-base",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.HF_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: prompt,
                    options: { wait_for_model: true }
                })
            }
        );

        const data = await response.json();

        const output = data[0]?.generated_text || "AI generation failed";

        res.status(200).json({ output });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}