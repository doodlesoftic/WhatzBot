import {
  Zap,
  Workflow,
  ShoppingCart,
  Code2,
  ShoppingBag,
  FileSpreadsheet,
  MessageCircle,
  GitBranch,
  Share2,
} from "lucide-react";

const BRAND_STYLES: Record<
  string,
  { bg: string; fg: string; Icon: typeof Zap }
> = {
  zapier: { bg: "bg-[#FF4F00]/10", fg: "text-[#FF4F00]", Icon: Zap },
  pabbly: { bg: "bg-[#1967D2]/10", fg: "text-[#1967D2]", Icon: Workflow },
  woocommerce: { bg: "bg-[#7F54B3]/10", fg: "text-[#7F54B3]", Icon: ShoppingCart },
  api: { bg: "bg-azure-500/10", fg: "text-azure-500", Icon: Code2 },
  shopify: { bg: "bg-[#95BF47]/15", fg: "text-[#5E8E3E]", Icon: ShoppingBag },
  "google-sheets": { bg: "bg-[#0F9D58]/10", fg: "text-[#0F9D58]", Icon: FileSpreadsheet },
  "whatsapp-commerce": { bg: "bg-brand-100", fg: "text-brand-600", Icon: MessageCircle },
  make: { bg: "bg-[#6D00CC]/10", fg: "text-[#6D00CC]", Icon: GitBranch },
  n8n: { bg: "bg-[#EA4B71]/10", fg: "text-[#EA4B71]", Icon: Share2 },
};

export function IntegrationLogo({
  slug,
  size = "md",
}: {
  slug: string;
  size?: "sm" | "md" | "lg";
}) {
  const style = BRAND_STYLES[slug] ?? {
    bg: "bg-brand-100",
    fg: "text-brand-600",
    Icon: Workflow,
  };
  const { Icon } = style;
  const box =
    size === "sm"
      ? "w-10 h-10 rounded-xl"
      : size === "lg"
      ? "w-14 h-14 rounded-2xl"
      : "w-12 h-12 rounded-2xl";
  const iconSize =
    size === "sm" ? "w-5 h-5" : size === "lg" ? "w-7 h-7" : "w-6 h-6";

  return (
    <div
      className={`${box} ${style.bg} ${style.fg} flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <Icon className={iconSize} strokeWidth={1.75} />
    </div>
  );
}
