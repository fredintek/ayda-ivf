export const getErrorMessage = (error: any) => {
  const msg = error.data?.message || error.message;
  return Array.isArray(msg) ? msg.join(", ") : msg || "Unknown error";
};
