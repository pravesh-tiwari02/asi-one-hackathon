export const analyzeIssue = async (description) => {
  const apiKey = import.meta.env.VITE_ASI1_API_KEY;
  if (!apiKey) {
    console.warn("No API key provided, returning simulated analysis.");
    return new Promise(resolve => {
      setTimeout(() => {
        const isUrgent = description.toLowerCase().includes('water') || description.toLowerCase().includes('fire') || description.toLowerCase().includes('accident');
        resolve({
          category: isUrgent ? "Emergency" : "Infrastructure",
          severity: isUrgent ? "High" : "Medium",
          actionPlan: isUrgent ? "Dispatched emergency crew immediately." : "Scheduled for inspection by municipal workers."
        });
      }, 1500);
    });
  }

  const systemMessage = `You are an AI Civic Assistant. Evaluate the user's issue report and extract structured details.
You must return only a JSON object matching this schema:
{
  "category": "String (e.g. Roads, Sanitation, Safety, Utilities)",
  "severity": "High | Medium | Low",
  "actionPlan": "A brief 1-sentence recommendation on how the city should address it."
}`;

  try {
    const response = await fetch('https://api.asi1.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'asi1-mini',
        messages: [
          { role: 'system', content: systemMessage },
          { role: 'user', content: description }
        ],
        // Note: Not all providers support response_format: json_object officially without strict prompt engineering
      })
    });

    if (!response.ok) throw new Error('Failed to reach ASI1 API');
    
    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Safely parse JSON from the potential markdown block
    const cleaned = content.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);

  } catch (err) {
    console.error("ASI1 API Error:", err);
    throw err;
  }
};
