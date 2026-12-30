"use client";

import React, { useEffect, useState } from "react";
import { Globe, RotateCcw, Save } from "lucide-react";
import { SuperAdminShell } from "@/components/SuperAdminShell";
import { useApp } from "@/context/AppContext";
import { INITIAL_WEBSITE_SETTINGS } from "@/data/platform-seed";
import { loadWebsiteSettings, saveWebsiteSettings } from "@/lib/platform-store";
import type { WebsiteSettings } from "@/types/platform";

export default function SuperAdminSettingsPage() {
  const { notify } = useApp();
  const [settings, setSettings] = useState<WebsiteSettings>(INITIAL_WEBSITE_SETTINGS);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSettings(loadWebsiteSettings());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveWebsiteSettings(settings);
    notify(
      "Website settings saved",
      "Public site details and white-label domain defaults have been updated.",
      "success"
    );
  };

  const handleReset = () => {
    setSettings(INITIAL_WEBSITE_SETTINGS);
    saveWebsiteSettings(INITIAL_WEBSITE_SETTINGS);
    notify("Settings reset", "Restored default Quizora website configuration.", "info");
  };

  return (
    <SuperAdminShell
      title="Settings"
      subtitle="Manage public website branding, hero copy, contact details, and white-label domain infrastructure"
      actions={
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F5F7FA] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Defaults
        </button>
      }
    >
      <form onSubmit={handleSave} className="max-w-4xl space-y-6">
        {/* General Website Identity */}
        <section className="rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#0B1F4D]">Public Website Identity</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Platform Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings((s) => ({ ...s, siteName: e.target.value }))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings((s) => ({ ...s, tagline: e.target.value }))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Homepage Hero Headline
            </label>
            <input
              type="text"
              value={settings.heroHeadline}
              onChange={(e) => setSettings((s) => ({ ...s, heroHeadline: e.target.value }))}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Homepage Hero Subheadline
            </label>
            <textarea
              rows={2}
              value={settings.heroSubheadline}
              onChange={(e) => setSettings((s) => ({ ...s, heroSubheadline: e.target.value }))}
              className="w-full rounded-lg border border-[#E5EAF1] p-2.5 text-sm"
            />
          </div>

          <div className="pt-2 border-t border-[#E5EAF1] space-y-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#0B1F4D] cursor-pointer">
              <input
                type="checkbox"
                checked={settings.announcementEnabled}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, announcementEnabled: e.target.checked }))
                }
                className="h-4 w-4 accent-[#3157C8]"
              />
              Show top announcement bar on website
            </label>
            <input
              type="text"
              value={settings.announcementText}
              onChange={(e) => setSettings((s) => ({ ...s, announcementText: e.target.value }))}
              disabled={!settings.announcementEnabled}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-xs disabled:bg-[#F5F7FA] disabled:text-[#94A3B8]"
            />
          </div>
        </section>

        {/* White-Label Domain Infrastructure */}
        <section className="rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-[#3157C8]" />
            <h2 className="text-sm font-bold text-[#0B1F4D]">White-Label Subdomain &amp; DNS Defaults</h2>
          </div>
          <p className="text-xs text-[#64748B]">
            Used by partner institutes when claiming a Quizora subdomain or connecting their own custom domain inside{" "}
            <strong>/institute/branding</strong>.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Base Subdomain Domain
              </label>
              <input
                type="text"
                value={settings.baseSubdomainDomain}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    baseSubdomainDomain: e.target.value.toLowerCase().trim(),
                  }))
                }
                placeholder="quizora.com"
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono"
              />
              <p className="text-[10px] text-[#64748B] mt-1">
                Partners get: <span className="font-mono">yourname.{settings.baseSubdomainDomain || "quizora.com"}</span>
              </p>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Custom Domain CNAME Target
              </label>
              <input
                type="text"
                value={settings.cnameTarget}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, cnameTarget: e.target.value.toLowerCase().trim() }))
                }
                placeholder="cname.quizora.com"
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono"
              />
              <p className="text-[10px] text-[#64748B] mt-1">
                Institutes point their DNS CNAME record here.
              </p>
            </div>
          </div>
        </section>

        {/* Contact & Footer */}
        <section className="rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#0B1F4D]">Contact &amp; Footer</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings((s) => ({ ...s, supportEmail: e.target.value }))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Support Phone
              </label>
              <input
                type="text"
                value={settings.supportPhone}
                onChange={(e) => setSettings((s) => ({ ...s, supportPhone: e.target.value }))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Office Address
            </label>
            <input
              type="text"
              value={settings.officeAddress}
              onChange={(e) => setSettings((s) => ({ ...s, officeAddress: e.target.value }))}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Footer Copyright Text
            </label>
            <input
              type="text"
              value={settings.footerCopyright}
              onChange={(e) => setSettings((s) => ({ ...s, footerCopyright: e.target.value }))}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            />
          </div>
        </section>

        {/* Platform Controls */}
        <section className="rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-3">
          <h2 className="text-sm font-bold text-[#0B1F4D]">Access Controls</h2>
          <label className="flex items-start gap-2.5 text-xs text-[#172033] cursor-pointer">
            <input
              type="checkbox"
              checked={settings.allowInstituteSignup}
              onChange={(e) =>
                setSettings((s) => ({ ...s, allowInstituteSignup: e.target.checked }))
              }
              className="mt-0.5 h-4 w-4 accent-[#3157C8]"
            />
            <span>
              <strong className="block">Allow New Institute Registrations</strong>
              <span className="text-[#64748B]">
                When disabled, only the Super Admin can manually add partner institutes.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-2.5 text-xs text-[#172033] cursor-pointer">
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => setSettings((s) => ({ ...s, maintenanceMode: e.target.checked }))}
              className="mt-0.5 h-4 w-4 accent-[#DC5555]"
            />
            <span>
              <strong className="block">Maintenance Mode (Demo Flag)</strong>
              <span className="text-[#64748B]">
                Toggle flag for scheduled platform maintenance notices (applied once backend is connected).
              </span>
            </span>
          </label>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
          >
            <Save className="h-4 w-4" />
            Save Website Settings
          </button>
        </div>
      </form>
    </SuperAdminShell>
  );
}
