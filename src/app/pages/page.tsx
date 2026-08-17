"use client";

import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import { useCms } from "@/lib/store";

export default function PagesPage() {
  const { pages } = useCms();

  return (
    <div>
      <PageHeader
        title="Pages"
        description="Static pages on your site."
      />

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-5 py-3 font-medium">Title</th>
              <th className="px-5 py-3 font-medium">Path</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Last Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pages.map((page) => (
              <tr key={page.id} className="hover:bg-gray-50">
                <td className="px-5 py-3.5">
                  <p className="font-medium text-gray-900">{page.title}</p>
                  <p className="truncate text-xs text-gray-500">{page.content}</p>
                </td>
                <td className="px-5 py-3.5 font-mono text-xs text-gray-600">
                  {page.slug}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={page.status} />
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap text-gray-600">
                  {formatDate(page.updatedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
