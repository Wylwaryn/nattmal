export const sendForm = async (data: Record<string, string>): Promise<{ success: boolean; message: string }> => {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/submit/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    return res.ok
      ? { success: true, message: json.message }
      : { success: false, message: json.error || "Erreur inconnue" };
  } catch {
    return { success: false, message: "Erreur de connexion au serveur." };
  }
};
