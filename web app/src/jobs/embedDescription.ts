export const embedDescription = async () => {
  console.log("embedDescription job started");
  
  try {
    const response = await fetch(`${process.env.FASTAPI_URL}/embeddings/update-embeddings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log("Embedding update result:", result);
    
    return result;
  } catch (error) {
    console.error("Error updating embeddings:", error);
    throw error;
  }
};