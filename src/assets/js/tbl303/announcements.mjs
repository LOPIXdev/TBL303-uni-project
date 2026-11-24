export function newestAnnouncements(announcements) {
  return [...announcements].sort((first, second) => {
    if (first.date === second.date) return 0;
    return first.date > second.date ? -1 : 1;
  });
}

export function announcementSummary({ summary, content }) {
  if (summary) return summary;
  const firstParagraph = content.trim().split(/\r?\n/)[0];
  return firstParagraph.length <= 160 ? firstParagraph : `${firstParagraph.slice(0, 157).trimEnd()}…`;
}
