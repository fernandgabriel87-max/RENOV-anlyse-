import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, GroundingSource, SearchDepth, SearchFilters } from "../types";

const parseJSONSafe = (text: string): AnalysisResult | null => {
  try {
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Failed to parse JSON from AI response:", e);
    return null;
  }
};

export const performDocumentSearch = async (
  query: string,
  depth: SearchDepth,
  filters: SearchFilters
): Promise<{ result: AnalysisResult; sources: GroundingSource[] }> => {
  if (!process.env.API_KEY) {
    throw new Error("Clé API manquante. Veuillez configurer process.env.API_KEY.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Construction de la requête enrichie
  let refinedQuery = `Trouver des documents, articles, thèses ou rapports sur : "${query}". `;
  
  refinedQuery += `Période de publication : entre ${filters.startYear} et ${filters.endYear}. `;
  
  if (filters.docTypes.length > 0) {
    refinedQuery += `Types de documents prioritaires : ${filters.docTypes.join(', ')}. `;
  }

  if (depth === SearchDepth.ACADEMIC) {
    refinedQuery += "Concentre-toi spécifiquement sur les thèses doctorales, mémoires de recherche et articles universitaires sociologiques ou architecturaux. ";
  } else if (depth === SearchDepth.TECHNICAL) {
    refinedQuery += "Concentre-toi sur les rapports gouvernementaux, études techniques du bâtiment et rapports d'observatoires de l'habitat. ";
  }

  refinedQuery += "Tu DOIS rechercher spécifiquement des cas d'étude au BÉNIN, en AFRIQUE DE L'OUEST, et à l'INTERNATIONAL concernant les propriétaires (auto-constructeurs) qui modifient leur maison.";

  const systemPrompt = `
    Tu es un assistant de recherche expert en sociologie de l'habitat et en urbanisme.
    Ta mission est de naviguer sur le web pour trouver des documents existants (thèses, rapports, articles).
    
    IMPORTANT : Tu dois structurer ton analyse géographiquement. Si tu ne trouves pas de cas spécifiques au Bénin, dis-le explicitement, mais cherche activement (Cotonou, Porto-Novo, habitat spontané).

    Format JSON STRICT attendu :
    {
      "summary": "Synthèse globale (3-4 phrases).",
      "keyFindings": ["Point clé 1", "Point clé 2"],
      "geoBreakdown": {
        "international": { "summary": "Tendances mondiales...", "keyStats": ["Stat 1"] },
        "africa": { "summary": "Tendances en Afrique...", "keyStats": ["Stat 1"] },
        "benin": { "summary": "Situation spécifique au Bénin (ou mentionner l'absence de données précises si non trouvé)...", "keyStats": ["Stat 1"] }
      },
      "keywords": [
        { "word": "Auto-construction", "relevance": 95, "context": "Mode dominant..." },
        { "word": "Extension", "relevance": 80, "context": "Pour la famille..." }
      ],
      "statistics": {
        "modificationTypes": [{"name": "Type", "value": 0}],
        "motivations": [{"name": "Motif", "value": 0}],
        "documentTypes": [{"name": "Thèse", "value": 0}]
      }
    }
    
    Utilise uniquement des sources réelles via Google Search. Cite les sources dans les métadonnées implicites.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: refinedQuery,
      config: {
        systemInstruction: systemPrompt,
        tools: [{ googleSearch: {} }],
      },
    });

    const candidate = response.candidates?.[0];
    
    if (!candidate) {
      throw new Error("Aucune réponse générée.");
    }

    const text = candidate.content.parts.map(p => p.text).join('') || "{}";
    const data = parseJSONSafe(text);

    if (!data) {
      throw new Error("Impossible de structurer les données. Essayez une recherche plus large.");
    }

    const groundingChunks = candidate.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter(chunk => chunk.web?.uri && chunk.web?.title)
      .map(chunk => ({
        title: chunk.web!.title!,
        uri: chunk.web!.uri!
      }));
    
    const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());

    return { result: data, sources: uniqueSources };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Erreur lors de la recherche.");
  }
};