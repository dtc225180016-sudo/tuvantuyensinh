export async function getChatbotResponse(message: string, history: any[] = []) {
  const r = await fetch("http://localhost:3001/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });

  const data = await r.json();
  if (!r.ok) throw new Error(data?.error || "Server error");

  return data.reply as string;
}
