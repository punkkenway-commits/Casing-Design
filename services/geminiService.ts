
import { GoogleGenAI, Type } from "@google/genai";
import { FormData, CasingDesignResponse } from '../types';

// This function should be defined in a secure backend in a real application.
// For this example, we assume process.env.API_KEY is available.
const getApiKey = () => {
    return process.env.API_KEY;
}

const buildPrompt = (data: FormData): string => {
  return `
    You are an expert petroleum engineer specializing in well casing design. Your task is to analyze the provided well data and generate a comprehensive, safe, and cost-effective casing design based on API and NACE standards.

    **INPUT DATA:**

    **1. Well & Environment:**
    - Well Name: ${data.wellName}
    - Well Type: ${data.wellType}
    - Bottom Hole Static Temperature (BHST): ${data.bhst}°F
    - Corrosive Environment: ${data.h2s} ppm H₂S, ${data.co2}% CO₂

    **2. Trajectory (sample):**
    MD (ft), TVD (ft)
    ${data.trajectory.slice(0, 10).map(p => `${p.md}, ${p.tvd}`).join('\n')}
    (Total ${data.trajectory.length} points)

    **3. Pressures (sample):**
    - Pore Pressure Profile: ${data.porePressure.length} points provided.
    - Fracture Pressure Profile: ${data.fracPressure.length} points provided.
    - FIT/LOT Tests: ${data.fitLotTests.map(t => `${t.section} at ${t.depth}ft to ${t.pressure}psi`).join('; ')}

    **4. Fluids & Cement:**
    - Mud Weights per section: ${data.sections.map(s => `${s.sectionName}: ${s.mudWeight} ppg`).join('; ')}
    - Cement Slurry Density: ${data.cementDensity} ppg
    - Top of Cement (TOC): ${data.cementTop} ft

    **5. Safety & Operations:**
    - Kick Tolerance: ${data.kickTolerance} bbl
    - BOP Test Pressure: ${data.bopTestPressure} psi
    - Casing Test Pressure: ${data.casingTestPressure} psi

    **6. Casing Options & Design Criteria:**
    - Available Casing Options: ${data.casingOptions.map(o => `${o.od}" OD with grades [${o.availableGrades.join(', ')}] and connections [${o.connectionTypes.join(', ')}]`).join('; ')}
    - Required Safety Factors: Burst=${data.safetyFactors.burst}, Collapse=${data.safetyFactors.collapse}, Tension=${data.safetyFactors.tension}

    **REQUIRED OUTPUT:**

    Generate a complete casing design in the specified JSON format.
    - Determine optimal setting depths for each casing string (Conductor, Surface, Intermediate, Production, etc.) with clear justifications.
    - Select the most suitable casing size, weight, grade, and connection for each section to meet the specified safety factors under all relevant load cases (e.g., burst from gas kick, collapse from lost circulation, tension during running).
    - Provide a summary of assumptions and recommendations. For H2S environments, strongly consider NACE MR0175/ISO 15156 compliant materials like L80.
    - Calculate the safe operating pressure window (Pore vs. Frac).
    - Provide MAASP values.
    - Perform a load case analysis summary.
  `;
};

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        pressureWindow: {
            type: Type.ARRAY,
            description: "Data for pressure window plot.",
            items: {
                type: Type.OBJECT,
                properties: {
                    tvd: { type: Type.NUMBER },
                    porePressure: { type: Type.NUMBER },
                    fracPressure: { type: Type.NUMBER },
                    mudWeight: { type: Type.NUMBER }
                }
            }
        },
        casingProgram: {
            type: Type.ARRAY,
            description: "The final recommended casing program.",
            items: {
                type: Type.OBJECT,
                properties: {
                    casingType: { type: Type.STRING },
                    settingDepthMd: { type: Type.NUMBER },
                    settingDepthTvd: { type: Type.NUMBER },
                    justification: { type: Type.STRING },
                    casingDetails: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                od: { type: Type.NUMBER },
                                weight: { type: Type.NUMBER },
                                grade: { type: Type.STRING },
                                connection: { type: Type.STRING },
                                topMd: { type: Type.NUMBER },
                                bottomMd: { type: Type.NUMBER }
                            }
                        }
                    }
                }
            }
        },
        loadCaseAnalysis: {
            type: Type.ARRAY,
            description: "Analysis of critical load cases.",
            items: {
                type: Type.OBJECT,
                properties: {
                    casingType: { type: Type.STRING },
                    loadCase: { type: Type.STRING },
                    burstLoad: { type: Type.NUMBER },
                    burstCapacity: { type: Type.NUMBER },
                    burstSf: { type: Type.NUMBER },
                    collapseLoad: { type: Type.NUMBER },
                    collapseCapacity: { type: Type.NUMBER },
                    collapseSf: { type: Type.NUMBER },
                    tensionLoad: { type: Type.NUMBER },
                    tensionCapacity: { type: Type.NUMBER },
                    tensionSf: { type: Type.NUMBER }
                }
            }
        },
        maaspValues: {
            type: Type.ARRAY,
            description: "MAASP values for each annulus.",
            items: {
                type: Type.OBJECT,
                properties: {
                    annulus: { type: Type.STRING },
                    maasp: { type: Type.NUMBER }
                }
            }
        },
        assumptions: { type: Type.ARRAY, items: { type: Type.STRING } },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ["pressureWindow", "casingProgram", "loadCaseAnalysis", "maaspValues", "assumptions", "recommendations"]
};


export const generateCasingDesign = async (formData: FormData): Promise<CasingDesignResponse> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API key is not configured. Please set the API_KEY environment variable.");
  }
  const ai = new GoogleGenAI({ apiKey });

  const prompt = buildPrompt(formData);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as CasingDesignResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('API_KEY_INVALID')) {
        throw new Error("The provided API key is invalid. Please check your configuration.");
    }
    throw new Error("Failed to generate casing design from AI. Please check the input data and try again.");
  }
};
