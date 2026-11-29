export const searchShoes = async (query) => {
  const response = await fetch(
    `https://api.pckt.sh/v1/nike/search?query=${query}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_KICKSDB_API_KEY}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch shoes");
  }
  return response.json();
};
