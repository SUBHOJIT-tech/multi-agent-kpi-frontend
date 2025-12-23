const API_URL = "https://multi-agent-kpi-backend.onrender.com";

export async function analyzeKPI(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  return response.json();
}

