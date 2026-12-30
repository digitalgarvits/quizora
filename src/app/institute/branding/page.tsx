"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Link2,
  Lock,
  Palette,
  RotateCcw,
  Save,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import Link from "next/link";
import { PortalShell } from "@/components/PortalShell";
import { useApp } from "@/context/AppContext";
import { useInstituteEntitlements } from "@/lib/entitlements";
import { INITIAL_WEBSITE_SETTINGS } from "@/data/platform-seed";
import {
  loadManagedInstitutes,
  loadWebsiteSettings,
  syncInstituteBrandingToPlatform,
} from "@/lib/platform-store";
import { INSTITUTE_PRESETS } from "@/lib/seed-data";
import { BRAND_COLOR_PRESETS } from "@/lib/theme";
import type { InstituteConfig } from "@/types";
import type { ManagedInstitute, WebsiteSettings } from "@/types/platform";
import { cn } from "@/lib/utils";

function sanitizeSubdomain(val: string): string {
  return val
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+/, "")
    .slice(0, 32);
}

function sanitizeDomain(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/\s+/g, "");
}

export default function InstituteBrandingPage() {
  const { institute, updateInstitute, applyInstitutePreset, notify } = useApp();
  const entitlements = useInstituteEntitlements(institute.shortCode);
  const [draft, setDraft] = useState<InstituteConfig>(institute);
  const [platformSettings, setPlatformSettings] = useState<WebsiteSettings>(
    INITIAL_WEBSITE_SETTINGS
  );
  const [otherInstitutes, setOtherInstitutes] = useState<ManagedInstitute[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setPlatformSettings(loadWebsiteSettings());
      setOtherInstitutes(loadManagedInstitutes());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const baseDomain = platformSettings.baseSubdomainDomain || "quizora.com";
  const cnameTarget = platformSettings.cnameTarget || `cname.${baseDomain}`;
  const currentSubdomain =
    sanitizeSubdomain(draft.subdomain || draft.shortCode.toLowerCase()) || "myinstitute";
  const fullSubdomainUrl = `${currentSubdomain}.${baseDomain}`;
  const cleanCustomDomain = sanitizeDomain(draft.customDomain || "");
  const activePreviewHost =
    cleanCustomDomain && draft.domainStatus === "Verified"
      ? cleanCustomDomain
      : cleanCustomDomain || fullSubdomainUrl;

  const subdomainTaken = otherInstitutes.some(
    (inst) =>
      inst.code.toUpperCase() !== draft.shortCode.toUpperCase() &&
      inst.domain.toLowerCase() === fullSubdomainUrl.toLowerCase()
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (subdomainTaken) {
      notify(
        "Subdomain unavailable",
        `${fullSubdomainUrl} is already claimed by another partner institute.`,
        "warning"
      );
      return;
    }

    const normalized: InstituteConfig = {
      ...draft,
      subdomain: currentSubdomain,
      customDomain: cleanCustomDomain || undefined,
      domainStatus: cleanCustomDomain
        ? draft.domainStatus === "Verified" &&
          cleanCustomDomain === sanitizeDomain(institute.customDomain || "")
          ? "Verified"
          : "Pending DNS"
        : "Not Connected",
    };

    setDraft(normalized);
    updateInstitute(normalized);
    syncInstituteBrandingToPlatform({
      code: normalized.shortCode,
      name: normalized.name,
      subdomain: normalized.subdomain,
      customDomain: normalized.customDomain,
      domainStatus: normalized.domainStatus,
      brandColor: normalized.primaryColor,
      logoText: normalized.logoText,
      logoUrl: normalized.logoUrl,
      baseDomain,
    });
  };

  const handleVerifyCustomDomain = () => {
    if (!cleanCustomDomain) {
      notify("Enter a domain first", "Add a custom domain like portal.youracademy.com.", "warning");
      return;
    }
    const verified: InstituteConfig = {
      ...draft,
      subdomain: currentSubdomain,
      customDomain: cleanCustomDomain,
      domainStatus: "Verified",
      domainVerifiedAt: "2026-12-30",
    };
    setDraft(verified);
    updateInstitute(verified);
    syncInstituteBrandingToPlatform({
      code: verified.shortCode,
      name: verified.name,
      subdomain: verified.subdomain,
      customDomain: verified.customDomain,
      domainStatus: "Verified",
      brandColor: verified.primaryColor,
      logoText: verified.logoText,
      logoUrl: verified.logoUrl,
      baseDomain,
    });
    notify(
      "Custom domain verified (Demo)",
      `${cleanCustomDomain} is now linked and synced to Super Admin.`,
      "success"
    );
  };

  const handleDisconnectDomain = () => {
    const updated: InstituteConfig = {
      ...draft,
      customDomain: undefined,
      domainStatus: "Not Connected",
      domainVerifiedAt: undefined,
    };
    setDraft(updated);
    updateInstitute(updated);
    syncInstituteBrandingToPlatform({
      code: updated.shortCode,
      name: updated.name,
      subdomain: currentSubdomain,
      customDomain: undefined,
      domainStatus: "Not Connected",
      brandColor: updated.primaryColor,
      logoText: updated.logoText,
      logoUrl: updated.logoUrl,
      baseDomain,
    });
    notify(
      "Custom domain removed",
      `Students can still access your portal at ${fullSubdomainUrl}.`,
      "info"
    );
  };

  const handleCopy = (key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1500);
    notify("Copied", value, "info");
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((d) => ({ ...d, logoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const customHostPrefix =
    cleanCustomDomain.split(".").length > 2 ? cleanCustomDomain.split(".")[0] : "portal";

  return (
    <PortalShell
      role="institute"
      title="Settings"
      subtitle="Manage your white-label website, subdomain, custom domain, logo, color theme, and contact details"
      actions={
        <button
          type="button"
          onClick={() => {
            applyInstitutePreset(INSTITUTE_PRESETS[0]);
            setDraft(INSTITUTE_PRESETS[0]);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Default
        </button>
      }
    >
      {/* Quick Presets */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-1">Quick Templates:</span>
        {INSTITUTE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              applyInstitutePreset(p);
              setDraft(p);
            }}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all bg-white cursor-pointer ${
              institute.id === p.id
                ? "border-[var(--brand)] ring-2 ring-[var(--brand-soft)] text-slate-900"
                : "border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: p.primaryColor }}
            />
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid xl:grid-cols-12 gap-6 items-start">
        {/* Customization Form */}
        <form onSubmit={handleSave} className="xl:col-span-7 space-y-6">
          {/* WHITE-LABEL DOMAIN & SUBDOMAIN CARD */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[var(--brand)]" />
                  Subdomain &amp; Custom Domain
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Give students a white-label web address with zero Quizora branding.
                </p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                  draft.domainStatus === "Verified"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : cleanCustomDomain
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-slate-50 text-slate-600 border-slate-200"
                )}
              >
                {draft.domainStatus === "Verified" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : cleanCustomDomain ? (
                  <Clock className="h-3.5 w-3.5" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" />
                )}
                {draft.domainStatus === "Verified"
                  ? "Custom Domain Verified"
                  : cleanCustomDomain
                  ? "Pending DNS"
                  : "Using Subdomain"}
              </span>
            </div>

            {/* Free Subdomain */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  1. Free {platformSettings.siteName} Subdomain
                </label>
                {!entitlements.canUseSubdomain && (
                  <Link
                    href="/institute/billing"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:underline"
                  >
                    <Lock className="h-3 w-3" />
                    Upgrade to unlock
                  </Link>
                )}
              </div>
              <div
                className={cn(
                  "flex items-center rounded-xl border border-slate-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-[var(--brand-soft)] focus-within:border-[var(--brand)]",
                  !entitlements.canUseSubdomain && "opacity-60 pointer-events-none bg-slate-50"
                )}
              >
                <span className="h-10 px-3 bg-slate-50 border-r border-slate-200 text-xs text-slate-400 flex items-center select-none">
                  https://
                </span>
                <input
                  type="text"
                  value={currentSubdomain}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, subdomain: sanitizeSubdomain(e.target.value) }))
                  }
                  placeholder="youracademy"
                  className="h-10 flex-1 px-3 text-sm font-mono text-slate-900 focus:outline-none"
                />
                <span className="h-10 px-3 bg-slate-50 border-l border-slate-200 text-xs font-mono text-slate-600 flex items-center">
                  .{baseDomain}
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px]">
                <span className={subdomainTaken ? "text-rose-600 font-medium" : "text-emerald-600 font-medium"}>
                  {subdomainTaken
                    ? `${fullSubdomainUrl} is already taken`
                    : `${fullSubdomainUrl} is available`}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("sub", `https://${fullSubdomainUrl}`)}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  {copiedKey === "sub" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  Copy URL
                </button>
              </div>
            </div>

            {/* Custom Domain */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs font-semibold text-slate-700">
                  2. Connect Your Own Custom Domain (White-Label)
                </label>
                {!entitlements.canUseCustomDomain ? (
                  <Link
                    href="/institute/billing"
                    className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 hover:bg-amber-100"
                  >
                    <Lock className="h-3 w-3" />
                    Locked on {entitlements.plan?.name || "current"} plan — Upgrade
                  </Link>
                ) : (
                  cleanCustomDomain && (
                    <button
                      type="button"
                      onClick={handleDisconnectDomain}
                      className="text-[11px] font-medium text-rose-600 hover:underline cursor-pointer"
                    >
                      Disconnect
                    </button>
                  )
                )}
              </div>
              <div
                className={cn(
                  "flex flex-col sm:flex-row gap-2",
                  !entitlements.canUseCustomDomain && "opacity-60 pointer-events-none"
                )}
              >
                <input
                  type="text"
                  value={draft.customDomain || ""}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      customDomain: e.target.value,
                      domainStatus: e.target.value.trim() ? "Pending DNS" : "Not Connected",
                    }))
                  }
                  placeholder="portal.youracademy.com"
                  className="ring-brand h-10 flex-1 rounded-xl border border-slate-200 px-3.5 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={handleVerifyCustomDomain}
                  className="h-10 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verify DNS
                </button>
              </div>

              {/* DNS Setup Instructions */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2">
                <p className="text-[11px] font-semibold text-slate-700">
                  Add these DNS records at your domain registrar (GoDaddy, Cloudflare, Namecheap):
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left">
                    <thead className="text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="py-1.5 pr-3 font-medium">Type</th>
                        <th className="py-1.5 pr-3 font-medium">Host / Name</th>
                        <th className="py-1.5 pr-3 font-medium">Value / Target</th>
                        <th className="py-1.5 text-right font-medium">Copy</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono text-slate-800 divide-y divide-slate-200/70">
                      <tr>
                        <td className="py-2 pr-3 font-semibold text-blue-700">CNAME</td>
                        <td className="py-2 pr-3">{customHostPrefix}</td>
                        <td className="py-2 pr-3">{cnameTarget}</td>
                        <td className="py-2 text-right">
                          <button
                            type="button"
                            onClick={() => handleCopy("cname", cnameTarget)}
                            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 cursor-pointer font-sans"
                          >
                            {copiedKey === "cname" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-3 font-semibold text-purple-700">TXT</td>
                        <td className="py-2 pr-3">_quizora-verify</td>
                        <td className="py-2 pr-3">
                          quizora-site={draft.shortCode.toLowerCase()}
                        </td>
                        <td className="py-2 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy("txt", `quizora-site=${draft.shortCode.toLowerCase()}`)
                            }
                            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 cursor-pointer font-sans"
                          >
                            {copiedKey === "txt" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[10px] text-slate-500">
                  Demo mode: clicking <strong>Verify DNS</strong> marks the domain verified locally and syncs it to Super Admin → Institutes.
                </p>
              </div>
            </div>
          </div>

          {/* IDENTITY, LOGO & COLOR THEME CARD */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Palette className="h-4 w-4 text-[var(--brand)]" />
                Identity &amp; Logo
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Institute Name
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                    className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Institute Code
                  </label>
                  <input
                    type="text"
                    value={draft.shortCode}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, shortCode: e.target.value.toUpperCase() }))
                    }
                    className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-mono uppercase"
                  />
                </div>
              </div>

              <div className="mt-4 grid sm:grid-cols-3 gap-4 items-center">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monogram (2 letters)
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    value={draft.logoText}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, logoText: e.target.value.toUpperCase() }))
                    }
                    className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold uppercase"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upload Custom Logo (PNG/JPG/SVG)
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      Choose Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="sr-only"
                      />
                    </label>
                    {draft.logoUrl && (
                      <button
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, logoUrl: undefined }))}
                        className="text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={draft.tagline}
                  onChange={(e) => setDraft((d) => ({ ...d, tagline: e.target.value }))}
                  className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            {/* Theme Colors */}
            <div className="pt-5 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Brand Color Theme</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {BRAND_COLOR_PRESETS.map((preset) => {
                  const selected = draft.primaryColor.toLowerCase() === preset.primary.toLowerCase();
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() =>
                        setDraft((d) => ({
                          ...d,
                          primaryColor: preset.primary,
                          accentColor: preset.accent,
                        }))
                      }
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        selected
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/60 flex items-center justify-center"
                        style={{ backgroundColor: preset.primary }}
                      >
                        {selected && <Check className="h-2.5 w-2.5 text-white" />}
                      </span>
                      {preset.name}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Brand Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.primaryColor}
                      onChange={(e) => setDraft((d) => ({ ...d, primaryColor: e.target.value }))}
                      className="h-10 w-12 rounded-lg border border-slate-200 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={draft.primaryColor}
                      onChange={(e) => setDraft((d) => ({ ...d, primaryColor: e.target.value }))}
                      className="ring-brand flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Secondary Accent Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.accentColor}
                      onChange={(e) => setDraft((d) => ({ ...d, accentColor: e.target.value }))}
                      className="h-10 w-12 rounded-lg border border-slate-200 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={draft.accentColor}
                      onChange={(e) => setDraft((d) => ({ ...d, accentColor: e.target.value }))}
                      className="ring-brand flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Copy & Contact */}
            <div className="pt-5 border-t border-slate-100 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">Portal Copy &amp; Contact Details</h3>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Hero / Login Welcome Headline
                </label>
                <input
                  type="text"
                  value={draft.welcomeHeadline}
                  onChange={(e) => setDraft((d) => ({ ...d, welcomeHeadline: e.target.value }))}
                  className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={draft.supportEmail}
                    onChange={(e) => setDraft((d) => ({ ...d, supportEmail: e.target.value }))}
                    className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={draft.phone}
                    onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
                    className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Address</label>
                <input
                  type="text"
                  value={draft.address}
                  onChange={(e) => setDraft((d) => ({ ...d, address: e.target.value }))}
                  className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Footer Copyright Text
                </label>
                <input
                  type="text"
                  value={draft.footerText}
                  onChange={(e) => setDraft((d) => ({ ...d, footerText: e.target.value }))}
                  className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={draft.allowSelfRegistration}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, allowSelfRegistration: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[var(--brand)]"
                />
                Allow students to self-register using the Institute Code
              </label>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="btn-brand inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold shadow-md cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Save Domain &amp; Live Theme
              </button>
            </div>
          </div>
        </form>

        {/* Live Side-by-Side Preview */}
        <div className="xl:col-span-5 space-y-5 xl:sticky xl:top-24">
          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            {/* Fake Browser Chrome Showing White-Label Domain */}
            <div className="bg-slate-100 border-b border-slate-200 px-3.5 py-2.5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 rounded-md bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-mono text-slate-700 flex items-center gap-1.5 truncate">
                <Lock className="h-3 w-3 text-emerald-600 shrink-0" />
                <span className="truncate">https://{activePreviewHost}</span>
              </div>
            </div>
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Live Preview · White-Label Student Banner
              </p>
              <div
                className="rounded-2xl p-5 text-white shadow-lg"
                style={{
                  background: `linear-gradient(130deg, ${draft.primaryColor}, ${draft.accentColor})`,
                }}
              >
                <BrandLogo
                  size="sm"
                  dark
                  override={{
                    name: draft.name,
                    logoText: draft.logoText,
                    logoUrl: draft.logoUrl,
                    primaryColor: draft.primaryColor,
                  }}
                />
                <h4 className="mt-4 text-lg font-bold leading-snug">{draft.welcomeHeadline}</h4>
                <p className="mt-1 text-xs text-white/80">{draft.tagline}</p>
                <div className="mt-4 inline-flex items-center rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900">
                  Code: {draft.shortCode}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Live Preview · Login Card Header
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
              <BrandLogo
                size="md"
                showTagline
                override={{
                  name: draft.name,
                  logoText: draft.logoText,
                  logoUrl: draft.logoUrl,
                  primaryColor: draft.primaryColor,
                  tagline: draft.tagline,
                }}
              />
              <div className="space-y-2">
                <div className="h-9 rounded-lg border border-slate-200 bg-white px-3 flex items-center text-xs text-slate-400">
                  student@{activePreviewHost}
                </div>
                <div
                  className="h-9 rounded-lg flex items-center justify-center text-xs font-semibold text-white shadow-sm"
                  style={{ backgroundColor: draft.primaryColor }}
                >
                  Sign In to {draft.name}
                </div>
              </div>
              <p className="text-[10px] text-slate-400 text-center">{draft.footerText}</p>
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
