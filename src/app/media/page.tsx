"use client";

import PageHeader from "@/components/PageHeader";
import { formatDate } from "@/lib/format";
import { useCms } from "@/lib/store";
import type { MediaItem } from "@/lib/types";

const typeIcons: Record<MediaItem["type"], string> = {
  image: "🖼",
  video: "🎬",
  document: "📄",
};

export default function MediaPage() {
  const { media } = useCms();

  return (
    <div>
      <PageHeader
        title="Media Library"
        description="Images, videos, and documents used across your site."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {media.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
          >
            <div
              className={`flex h-32 items-center justify-center text-4xl ${item.color}`}
            >
              <span aria-hidden>{typeIcons[item.type]}</span>
            </div>
            <div className="p-3">
              <p className="truncate text-sm font-medium text-gray-900">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs text-gray-500">
                {item.size} · {formatDate(item.uploadedAt)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
