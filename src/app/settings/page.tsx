"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

export default function SettingsPage() {
  const [siteName, setSiteName] = useState("My Awesome Site");
  const [tagline, setTagline] = useState("Content that matters.");
  const [postsPerPage, setPostsPerPage] = useState("10");
  const [allowComments, setAllowComments] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl">
      <PageHeader
        title="Settings"
        description="General configuration for your site."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-gray-200 bg-white p-6"
      >
        <div>
          <label htmlFor="siteName" className="mb-1.5 block text-sm font-medium text-gray-700">
            Site name
          </label>
          <input
            id="siteName"
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="tagline" className="mb-1.5 block text-sm font-medium text-gray-700">
            Tagline
          </label>
          <input
            id="tagline"
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="postsPerPage" className="mb-1.5 block text-sm font-medium text-gray-700">
            Posts per page
          </label>
          <select
            id="postsPerPage"
            value={postsPerPage}
            onChange={(e) => setPostsPerPage(e.target.value)}
            className={inputClass}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
        <label className="flex items-center gap-2.5 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={allowComments}
            onChange={(e) => setAllowComments(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          Allow comments on posts
        </label>

        <div className="flex items-center gap-3 border-t border-gray-100 pt-5">
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Save settings
          </button>
          {saved && (
            <span className="text-sm font-medium text-emerald-600">
              Settings saved.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
