const API_URL = "https://portfolio-dashboard-9mvm.onrender.com/api";

export async function fetchStocks() {
  const response = await fetch(`${API_URL}/stocks`);

  if (!response.ok) {
    throw new Error("Failed to fetch stocks");
  }

  return response.json();
}
