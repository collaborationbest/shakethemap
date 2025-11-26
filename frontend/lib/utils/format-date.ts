export const formatDate = (dateString: string | Date) => {
  return new Date(dateString).toLocaleDateString("fr-FR");
};

export const formatLocaleDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};
