import "dotenv/config";

const apiKey = process.env.GEMINI_API_KEY;

const getGeminiAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
            contents: [
                {
                    role: "user",
                    parts: [{ text: message }],
                },
            ],
        }),
    };

    try {
        const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", options);
        const data = await response.json();
        console.log("Full response:", JSON.stringify(data, null, 2));
        const content =
            data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "Sorry, I couldn't get a response.";

        return content;
    } catch (err) {
        console.error("Error:", err);
        throw new Error("Failed to get response from Gemini API");
    }
};

export default getGeminiAPIResponse;