export async function fetchStocks() {
  const response = await fetch("http://localhost:5000/api/stocks");
  if (!response.ok) {
    throw new Error("Failed to fetch stocks");
  }
  return response.json();
}
