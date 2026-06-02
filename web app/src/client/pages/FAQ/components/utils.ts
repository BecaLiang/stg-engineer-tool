export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "pending":
      return "bg-blue-100 text-blue-800 hover:bg-blue-200";
    case "reviewing":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
    case "closed":
      return "bg-green-100 text-green-800 hover:bg-green-200";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-200";
  }
};

export const truncateText = (text: string | undefined, maxLength: number = 50) => {
  if (!text) return "-";
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

export const formatDate = (date: string | Date | undefined) => {
  if (!date) return "-";
  try {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return "-";
    return dateObj.toLocaleDateString();
  } catch {
    return "-";
  }
}; 