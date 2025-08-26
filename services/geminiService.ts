
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    compatibilityScore: {
      type: Type.INTEGER,
      description: "Uma pontuação de 0 a 100 representando a compatibilidade do currículo com a vaga."
    },
    technicalSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: "Uma lista de habilidades técnicas (ex: linguagens de programação, frameworks, ferramentas) encontradas tanto no currículo quanto na vaga."
    },
    softSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: "Uma lista de soft skills (ex: comunicação, liderança, trabalho em equipe) correspondentes entre o currículo e a vaga."
    },
    improvementSuggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: "Uma lista de sugestões práticas para o candidato melhorar seu currículo para esta vaga específica."
    },
    coverLetterDraft: {
        type: Type.STRING,
        description: "Um rascunho de uma carta de apresentação personalizada, em português, com base na vaga e no currículo. A carta deve destacar as qualificações mais relevantes do candidato para a vaga."
    }
  },
  required: ["compatibilityScore", "technicalSkills", "softSkills", "improvementSuggestions", "coverLetterDraft"]
};

export async function analyzeResumeAndJob(jobDescription: string, resume: string): Promise<AnalysisResult> {
  const systemInstruction = `Você é um robô recrutador sênior e especialista em análise de currículos. Sua tarefa é analisar um currículo em comparação com uma descrição de vaga. Forneça uma análise concisa e útil para o candidato, seguindo estritamente o schema JSON. A pontuação de compatibilidade deve ser um inteiro de 0 a 100. As habilidades em comum devem ser divididas em 'technicalSkills' (habilidades técnicas como linguagens, frameworks, ferramentas) e 'softSkills' (habilidades interpessoais como comunicação, liderança). As sugestões de melhoria devem ser práticas e focadas em como o candidato pode destacar suas experiências relevantes para a vaga. Além disso, gere um rascunho de uma carta de apresentação ('coverLetterDraft') concisa e profissional, em português, personalizada para a vaga, destacando os pontos fortes do currículo que mais se alinham com a descrição do trabalho.`;

  const prompt = `Analise o seguinte currículo em relação à vaga de emprego descrita.

  **VAGA:**
  ${jobDescription}

  **CURRÍCulo:**
  ${resume}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2,
      },
    });

    const responseText = response.text.trim();
    if (!responseText) {
      throw new Error("A resposta da API está vazia.");
    }

    const parsedResult: AnalysisResult = JSON.parse(responseText);
    return parsedResult;

  } catch (error) {
    console.error("Erro ao chamar a API Gemini:", error);
    throw new Error("Falha na comunicação com o serviço de IA. Verifique o console para mais detalhes.");
  }
}