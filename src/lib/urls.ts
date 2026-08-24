export function withBase(url: string): string {
	if (!url) return "/";
	if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("mailto:") || url.startsWith("tel:")) {
		return url;
	}
	const base = import.meta.env.BASE_URL || "/";
	const cleanBase = base.endsWith("/") ? base.slice(0, -1) : base;
	const cleanUrl = url.startsWith("/") ? url : `/${url}`;
	return `${cleanBase}${cleanUrl}` || "/";
}
