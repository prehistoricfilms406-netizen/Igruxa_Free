"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import type { Game } from "@/lib/types";

const PLATFORMS: Game["platform"][] = ["windows", "mac", "linux", "web", "multi"];

export default function UploadForm() {
  const t = useTranslations("upload");
  const tPlatform = useTranslations("platforms");
  const locale = useLocale();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t("error"));
      }

      setSuccess(true);
      form.reset();
      setTimeout(() => router.push(`/${locale}/games/${data.game.id}`), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">{t("title")}</h1>
        <p className="mt-2 text-muted">{t("subtitle")}</p>
      </div>

      <div className="mb-6 rounded-lg border border-border bg-card/50 p-4 text-sm text-muted">
        ℹ️ {t("mvpNote")}
      </div>

      {success && (
        <div className="mb-6 rounded-lg border border-success/30 bg-success/10 p-4 text-success">
          ✅ {t("success")}
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-lg border border-danger/30 bg-danger/10 p-4 text-danger">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-medium">
            {t("form.title")}
          </label>
          <input
            id="title"
            name="title"
            required
            placeholder={t("form.titlePlaceholder")}
            className="w-full rounded-lg border border-border bg-card px-4 py-2.5 outline-none focus:border-accent"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium">
            {t("form.description")}
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            placeholder={t("form.descriptionPlaceholder")}
            className="w-full resize-none rounded-lg border border-border bg-card px-4 py-2.5 outline-none focus:border-accent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="version" className="mb-1.5 block text-sm font-medium">
              {t("form.version")}
            </label>
            <input
              id="version"
              name="version"
              required
              defaultValue="1.0.0"
              placeholder={t("form.versionPlaceholder")}
              className="w-full rounded-lg border border-border bg-card px-4 py-2.5 outline-none focus:border-accent"
            />
          </div>

          <div>
            <label htmlFor="platform" className="mb-1.5 block text-sm font-medium">
              {t("form.platform")}
            </label>
            <select
              id="platform"
              name="platform"
              required
              className="w-full rounded-lg border border-border bg-card px-4 py-2.5 outline-none focus:border-accent"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {tPlatform(p)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="file" className="mb-1.5 block text-sm font-medium">
            {t("form.file")}
          </label>
          <input
            id="file"
            name="file"
            type="file"
            required
            className="w-full rounded-lg border border-border bg-card px-4 py-2.5 file:mr-4 file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-1 file:text-sm file:text-white"
          />
          <p className="mt-1 text-xs text-muted">{t("form.fileHint")}</p>
        </div>

        <div>
          <label htmlFor="cover" className="mb-1.5 block text-sm font-medium">
            {t("form.cover")}
          </label>
          <input
            id="cover"
            name="cover"
            type="file"
            accept="image/*"
            className="w-full rounded-lg border border-border bg-card px-4 py-2.5 file:mr-4 file:rounded-md file:border-0 file:bg-accent/70 file:px-3 file:py-1 file:text-sm file:text-white"
          />
          <p className="mt-1 text-xs text-muted">{t("form.coverHint")}</p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-accent py-3 font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-50 glow-accent"
        >
          {loading ? t("form.submitting") : t("form.submit")}
        </button>
      </form>
    </div>
  );
}
