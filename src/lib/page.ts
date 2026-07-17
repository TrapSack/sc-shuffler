/** Pages where the shuffle widget is meaningful (playlists, likes, stream…). */
export const isValidPage = (href: string = location.href): boolean => {
  return /soundcloud\.com\/(feed|stream|[^/]+\/(sets\/|likes|tracks|reposts))/.test(
    href,
  );
};
