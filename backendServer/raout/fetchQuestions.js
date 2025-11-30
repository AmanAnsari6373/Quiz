// const { GoogleGenerativeAI } = require("@google/generative-ai");

// // Access your API key as an environment variable
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function fetchMcqQuestions() {
//   // For text-only input, use the gemini-pro model
//   const model = genAI.getGenerativeModel({ model: "gemini-pro"});

//   const prompt = "Generate 10 multiple choice questions about computer science with 4 options and a correct answer for each.";

//   try {
//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     const text = response.text();
//     console.log(text);
//     // In a real application, you would parse 'text' into a JSON structure.
//     // For now, we'll return the raw text.
//     return text;
//   } catch (error) {
//     console.error("Error fetching questions:", error);
//     return { error: "Failed to fetch questions from Gemini API." };
//   }
// }

// module.exports = { fetchMcqQuestions };