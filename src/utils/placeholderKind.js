// Maps an artifact to a placeholder "material" so missing media still feels
// intentional and specific to the work, rather than a generic gray box.
const KEYWORD_MAP = [
  [/film|cinemat|super\s?8|16mm|storyboard|contact sheet/i, "film"],
  [/photograph|camera|image research/i, "photograph"],
  [/react|vite|framer|web development|digital archive/i, "wireframe"],
  [/code|python|opencv|terminal|script|algorithm/i, "code"],
  [/blender|3d|render|spatial|gallery/i, "render"],
  [/touchdesigner|node|installation|real-time/i, "signal"],
  [/notebook|journal|log|research|notes|writing/i, "notebook"],
  [/wireframe|figma|interface|design/i, "wireframe"],
  [/sketch|drawing/i, "sketch"],
  [/texture|material/i, "texture"],
];

export function placeholderKindFor(artifact) {
  if (artifact.variant && artifact.variant !== "standard") {
    switch (artifact.variant) {
      case "notebook":
        return "notebook";
      case "contact-sheet":
        return "film";
      case "photograph":
        return "photograph";
      case "sketch":
        return "sketch";
      case "narrow-landscape":
        return "code";
      case "square":
        return "texture";
      default:
        break;
    }
  }
  const haystack = `${artifact.category} ${artifact.title} ${(artifact.tools || []).join(" ")}`;
  for (const [pattern, kind] of KEYWORD_MAP) {
    if (pattern.test(haystack)) return kind;
  }
  return "paper";
}
