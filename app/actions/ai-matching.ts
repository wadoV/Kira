"use server";

export async function getSmartMatch(petData: any, caregivers: any[]) {
  const prompt = `
You are an expert pet matchmaker.
Given this pet:
${JSON.stringify({ 
  species: petData.species, 
  breed: petData.breed, 
  size: petData.size, 
  ageGroup: petData.ageGroup, 
  behaviorTags: petData.behaviorTags 
})}

And these caregivers:
${JSON.stringify(caregivers)}

Return a JSON with the best match. The output must be strictly valid JSON in this format: {"bestMatchId": "id_here", "reason": "short explanation in Spanish of why"}
`;

  try {
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "phi3",
        prompt: prompt,
        stream: false,
        format: "json",
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama HTTP error: ${response.status}`);
    }

    const textPayload = await response.text();
    const json = JSON.parse(textPayload);
    const matchData = JSON.parse(json.response);
    
    return { success: true, match: matchData };
  } catch (error) {
    console.error("Ollama match error:", error);
    return { 
      success: false, 
      match: { "bestMatchId": null, "reason": "IA en mantenimiento. Intenta de nuevo con Ollama encendido." } 
    };
  }
}
