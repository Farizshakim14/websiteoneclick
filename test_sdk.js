const { GoogleGenerativeAI } = require('@google/generative-ai');
const key = process.argv[2];
const genAI = new GoogleGenerativeAI(key);
async function run() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});
  try {
    const result = await model.generateContent("Hello");
    console.log(result.response.text());
  } catch (err) {
    console.error(err);
  }
}
run();
