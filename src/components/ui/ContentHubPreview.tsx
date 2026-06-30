import { FileText, LayoutGrid, Play, Search } from "lucide-react";
import { CONTENT_HUB, type ContentHubItemType } from "@/data/contentHub";

function ContentThumb({ type }: { type: ContentHubItemType }) {
  if (type === "video") {
    return (
      <div className="flex h-full min-h-[48px] items-center justify-center bg-gradient-to-br from-feater-bordeaux/30 to-transparent">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
          <Play className="h-3 w-3 fill-white text-white" />
        </div>
      </div>
    );
  }
  if (type === "doc") {
    return (
      <div className="flex h-full min-h-[48px] items-center justify-center bg-white/[0.04]">
        <FileText className="h-5 w-5 text-white/35" />
      </div>
    );
  }
  if (type === "catalog") {
    return (
      <div className="grid h-full min-h-[48px] grid-cols-2 gap-1 p-2">
        <div className="rounded bg-white/10" />
        <div className="rounded bg-white/8" />
        <div className="rounded bg-white/8" />
        <div className="rounded bg-white/6" />
      </div>
    );
  }
  return (
    <div className="h-full min-h-[48px] bg-gradient-to-br from-white/12 to-feater-bordeaux/10" />
  );
}

interface ContentHubPreviewProps {
  variant?: "hero" | "compact" | "mini";
  showSidebar?: boolean;
}

export function ContentHubPreview({
  variant = "hero",
  showSidebar = true,
}: ContentHubPreviewProps) {
  const isHero = variant === "hero";
  const isMini = variant === "mini";
  const items = isMini ? CONTENT_HUB.items.slice(0, 4) : CONTENT_HUB.items;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#080808] ${
        isHero ? "shadow-[0_32px_80px_rgba(128,0,8,0.12)]" : ""
      }`}
    >
      {!isMini && (
        <div className="flex items-center gap-2 border-b border-white/8 bg-black/70 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <div className="mx-auto rounded bg-white/5 px-3 py-0.5">
            <span className="text-[10px] text-feater-gray">{CONTENT_HUB.url}</span>
          </div>
        </div>
      )}

      <div className="flex">
        {showSidebar && !isMini && (
          <div className="hidden w-28 shrink-0 border-r border-white/8 bg-black/50 py-4 sm:block lg:w-36">
            <p className="px-3 text-[9px] font-semibold uppercase leading-tight tracking-wider text-feater-red">
              {CONTENT_HUB.name}
            </p>
            <nav className="mt-4 space-y-1 px-2">
              {CONTENT_HUB.nav.map((item, i) => (
                <div
                  key={item}
                  className={`rounded-md px-2 py-1.5 text-[10px] ${
                    i === 0
                      ? "bg-feater-red/15 text-feater-white"
                      : "text-feater-gray"
                  }`}
                >
                  {item}
                </div>
              ))}
            </nav>
          </div>
        )}

        <div className={`flex-1 ${isMini ? "p-3" : "p-4 sm:p-5"}`}>
          {!isMini && (
            <div className="mb-3 flex items-center justify-between sm:hidden">
              <span className="text-xs font-medium text-feater-white">{CONTENT_HUB.name}</span>
              <LayoutGrid className="h-3.5 w-3.5 text-feater-gray" />
            </div>
          )}

          <div
            className={`mb-3 flex items-center gap-2 rounded-lg border border-feater-red/20 bg-feater-red/5 ${
              isMini ? "px-2.5 py-1.5" : "px-3 py-2"
            }`}
          >
            <Search className="h-3 w-3 shrink-0 text-feater-red" />
            <span className={`text-feater-gray ${isMini ? "text-[10px]" : "text-[11px]"}`}>
              {CONTENT_HUB.searchPlaceholder}
            </span>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {CONTENT_HUB.quickFilters.map((f, i) => (
              <span
                key={f}
                className={`rounded-full text-[10px] ${
                  i === 0
                    ? "bg-feater-red px-2.5 py-0.5 text-white"
                    : "border border-white/10 px-2 py-0.5 text-feater-gray"
                }`}
              >
                {f}
              </span>
            ))}
          </div>

          <div className={`grid grid-cols-3 gap-1.5 ${isMini ? "" : "sm:gap-2"}`}>
            {items.map((item) => (
              <div
                key={item.title}
                className={`${item.span} overflow-hidden rounded-lg border border-white/8 ${
                  item.featured
                    ? "bg-gradient-to-br from-feater-red/30 to-feater-bordeaux/20"
                    : "bg-white/[0.03]"
                } ${item.span.includes("row-span") && !isMini ? "min-h-[100px]" : ""}`}
              >
                <ContentThumb type={item.type} />
                <div className="border-t border-white/5 p-1.5">
                  <span className="text-[8px] uppercase tracking-wider text-feater-red">
                    {item.tag}
                  </span>
                  <p className="truncate text-[10px] text-feater-white/85">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Alias para compatibilidad interna
export { ContentHubPreview as MediaHubPreview };
