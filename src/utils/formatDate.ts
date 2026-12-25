// src/utils/formatDate.ts
export const formatDate = (dateString: string = ""): string => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" });
  const year = date.toLocaleString("default", { year: "2-digit" });

  const daySuffix = (day: number): string => {
    if (day > 3 && day < 21) return "th";
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${day}${daySuffix(day)} ${month}, ${year}`;
};

/**
 * Event dates are typed into the admin as local time but stored as UTC, so
 * they are read back as UTC. Otherwise an evening event shows the next day.
 */
export const formatEventDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  const day = date.getUTCDate();
  const month = date.toLocaleString("en-IN", {
    month: "long",
    timeZone: "UTC",
  });

  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";

  return `${day}${suffix} ${month}, ${date.getUTCFullYear()}`;
};
