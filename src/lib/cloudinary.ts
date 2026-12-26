export type WebMediaPreset =
  | "avatar"
  | "avatarLg"
  | "thumb"
  | "banner"
  | "post"
  | "og"
  | "videoPoster"
  | "videoStream";

const PRESET_TRANSFORMS: Record<WebMediaPreset, string> = {
  avatar: "f_auto,q_auto,w_200,h_200,c_fill,g_auto",
  avatarLg: "f_auto,q_auto,w_320,h_320,c_fill,g_auto",
  thumb: "f_auto,q_auto,w_480,c_limit",
  banner: "f_auto,q_auto,w_1200,c_limit",
  post: "f_auto,q_auto,w_1200,c_limit",
  og: "f_jpg,q_auto,w_800,c_limit",
  videoPoster: "so_0,f_auto,q_auto,w_480,c_fill",
  videoStream: "f_auto,q_auto,vc_auto,w_720,c_limit",
};

const CLOUDINARY_UPLOAD_RE =
  /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/(?:image|video|auto)\/upload\/)(.+)$/i;
const TRANSFORM_TOKEN_RE = /^(?:[a-z]{1,4}_[^/]+|t_[^/]+)$/i;
const VIDEO_EXT_RE = /\.(mp4|mov|avi|webm|mkv|m4v)$/i;
const DOC_EXT_RE = /\.(pdf|doc|docx)$/i;

export function isCloudinaryUrl(url?: string | null): boolean {
  if (!url) return false;
  return url.toLowerCase().includes("res.cloudinary.com/");
}

function isTransformSegment(segment: string): boolean {
  if (!segment || /^v\d+$/.test(segment)) return false;
  return segment.split(",").every((token) => TRANSFORM_TOKEN_RE.test(token));
}

export function stripCloudinaryCacheBuster(url: string): string {
  return url.trim().replace(/([?&])v=\d+(&?)/, (_, prefix: string, trailing: string) => {
    if (prefix === "?" && trailing) return "?";
    if (prefix === "&" && trailing) return "&";
    return "";
  });
}

export function optimizeCloudinaryUrl(
  rawUrl?: string | null,
  preset: WebMediaPreset = "banner"
): string {
  if (!rawUrl || !rawUrl.trim()) return "";
  const clean = stripCloudinaryCacheBuster(rawUrl);
  if (!isCloudinaryUrl(clean)) return clean;

  const pathOnly = clean.split("?")[0].toLowerCase();
  if (pathOnly.includes("/raw/upload/") || DOC_EXT_RE.test(pathOnly)) {
    return clean;
  }

  const normalizedHttps = clean.startsWith("http://")
    ? clean.replace(/^http:\/\//i, "https://")
    : clean;

  const match = normalizedHttps.match(CLOUDINARY_UPLOAD_RE);
  if (!match) return normalizedHttps;

  let prefix = match[1];
  let rest = match[2];
  let query = "";
  const qIdx = rest.indexOf("?");
  if (qIdx !== -1) {
    query = rest.slice(qIdx);
    rest = rest.slice(0, qIdx);
  }

  const segments = rest.split("/").filter(Boolean);
  while (segments.length > 1 && isTransformSegment(segments[0])) {
    segments.shift();
  }

  const transform = PRESET_TRANSFORMS[preset];
  if (preset === "videoPoster" && segments.length > 0) {
    prefix = prefix.replace(/\/(?:image|auto)\/upload\/$/i, "/video/upload/");
    segments[segments.length - 1] = segments[segments.length - 1].replace(
      VIDEO_EXT_RE,
      ".jpg"
    );
  }

  return `${prefix}${transform}/${segments.join("/")}${query}`;
}
