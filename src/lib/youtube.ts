/** The video's ID, from any of the links YouTube's own Share and address bar give. */
export function youtubeId(url: string): string {
  const { hostname, pathname, searchParams } = new URL(url);
  const id = hostname === 'youtu.be' ? pathname.slice(1) : (searchParams.get('v') ?? pathname.match(/^\/(?:embed|live|shorts)\/([^/]+)/)?.[1]);
  if (!/(^|\.)(youtube\.com|youtu\.be)$/.test(hostname) || !id || !/^[\w-]{11}$/.test(id)) {
    throw new Error(`Not a YouTube video link: ${url}`);
  }
  return id;
}
