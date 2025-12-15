import { GoogleGenAI } from "@google/genai";
import { MathProblem, ProblemType } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getExplanation = async (problem: MathProblem): Promise<string> => {
  if (!apiKey) {
    return "Ik kan momenteel geen verbinding maken met mijn brein (geen API key). Vraag je leraar om hulp!";
  }

  try {
    const operationSymbol = problem.type === ProblemType.ADDITION ? '+' : '-';
    const problemText = `${problem.num1} ${operationSymbol} ${problem.num2}`;
    
    const prompt = `
      Je bent een vriendelijke, enthousiaste leraar voor kinderen van 6-8 jaar.
      De leerling probeert deze som op te lossen: ${problemText}.
      Dit is een som "over het tiental".
      
      Leg in maximaal 3 korte zinnen uit hoe je dit oplost met de "splitsen" methode (eerst naar de 10).
      Gebruik een leuke metafoor (zoals snoepjes, knikkers, of dieren).
      Geef NIET direct het antwoord, maar help ze op weg.
      Spreek Nederlands.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Hmm, ik weet het even niet. Probeer de stappen te volgen!";
  } catch (error) {
    console.error("Gemini error:", error);
    return "Oeps, er ging iets mis bij het nadenken. Probeer het zelf nog eens!";
  }
};

export const getEncouragement = async (correct: boolean): Promise<string> => {
    if (!apiKey) return correct ? "Goed zo!" : "Jammer, volgende keer beter!";
    
    try {
        const prompt = correct 
            ? "Geef een heel kort, super enthousiast compliment in het Nederlands aan een kind dat net een moeilijke som goed had."
            : "Geef een heel korte, opbeurende zin in het Nederlands aan een kind dat een foutje maakte. Zeg dat fouten maken mag.";

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text || (correct ? "Fantastisch!" : "Geeft niks!");
    } catch (e) {
        return correct ? "Top gedaan!" : "Volgende keer beter!";
    }
}
