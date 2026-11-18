export const searchShoes = async (query) => {
  const response = await fetch(
    `https://pixabay.com/api/?key=${import.meta.env.VITE_PIXABAY_API_KEY}&q=${query}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch shoes");
  }
  return response.json();
};
