"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";

import type { CampaignBriefOption, GenerateCampaignInput } from "@/types/campaign";

interface CampaignFormProps {
  onGenerate: (details: GenerateCampaignInput) => Promise<void>;
  isSubmitting: boolean;
  initialBrief?: GenerateCampaignInput;
  briefOptions?: CampaignBriefOption[];
}

const goalOptions = [
  "Get more appointment bookings",
  "Generate more qualified leads",
  "Increase store walk-ins",
  "Boost online orders",
  "Build local brand awareness",
  "Generate more WhatsApp leads",
];

const businessTypeOptions = [
  "Skin & Wellness Clinic",
  "CA / Finance Advisory",
  "Neighbourhood Cafe",
  "D2C Brand",
  "Fitness Studio",
  "Coaching Institute",
  "Home Services Business",
];

const outputPreview = [
  "Headline",
  "Ad copy",
  "Caption",
  "Hashtags",
  "Budget split",
  "7-day plan",
];

const emptyBrief: GenerateCampaignInput = {
  businessName: "",
  businessType: businessTypeOptions[0],
  targetAudience: "",
  location: "",
  budget: 25000,
  goal: goalOptions[0],
};

export function CampaignForm({
  onGenerate,
  isSubmitting,
  initialBrief,
  briefOptions = [],
}: CampaignFormProps) {
  const [form, setForm] = useState<GenerateCampaignInput>(initialBrief || emptyBrief);

  useEffect(() => {
    if (initialBrief) {
      setForm(initialBrief);
    }
  }, [initialBrief]);

  const handleChange =
    (field: keyof GenerateCampaignInput) =>
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      const nextValue =
        field === "budget" ? Number(event.target.value) : event.target.value;

      setForm((current) => ({
        ...current,
        [field]: nextValue,
      }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onGenerate(form);
  };

  return (
    <form className="studio-form-shell overflow-hidden p-0" onSubmit={handleSubmit}>
      <div className="border-b border-slate-200/70 px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <span className="section-label">Campaign brief</span>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">
              Start with a sharp business snapshot
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Keep the input short and specific. AdSpark will turn it into a polished
              campaign narrative with messaging, channel strategy, budget thinking, and a
              one-week rollout plan.
            </p>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={() => setForm(initialBrief || emptyBrief)}
          >
            {initialBrief ? "Reuse latest saved brief" : "Clear form"}
          </button>
        </div>

        {briefOptions.length ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {briefOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-left transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50"
                onClick={() => setForm(option.brief)}
              >
                <span className="block text-sm font-semibold text-slate-900">
                  {option.label}
                </span>
                <span className="mt-1 block text-xs text-slate-500">{option.summary}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 px-6 py-6 sm:px-8 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Business name</span>
            <input
              className="field"
              value={form.businessName}
              onChange={handleChange("businessName")}
              placeholder="Saffron Skin Studio"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Business type</span>
            <select
              className="field"
              value={form.businessType}
              onChange={handleChange("businessType")}
            >
              {businessTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Goal</span>
            <select className="field" value={form.goal} onChange={handleChange("goal")}>
              {goalOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Location</span>
            <input
              className="field"
              value={form.location}
              onChange={handleChange("location")}
              placeholder="Bandra, Mumbai"
              required
            />
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Target audience</span>
            <textarea
              className="textarea-field"
              value={form.targetAudience}
              onChange={handleChange("targetAudience")}
              placeholder="women 23-40 in Mumbai looking for trusted skincare, bridal glow treatments, and premium self-care"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Budget (Rs / INR)</span>
            <input
              className="field"
              min={5000}
              step={1000}
              type="number"
              value={form.budget}
              onChange={handleChange("budget")}
              required
            />
          </label>
        </div>

        <aside className="studio-preview-panel p-6">
          <span className="studio-chip">What gets generated</span>
          <h3 className="mt-4 text-2xl font-semibold text-white">
            A launch-ready campaign package in one pass
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            The output is designed for founders and operators who need a complete campaign
            strategy instead of a plain wall of text, with platform and budget suggestions
            that fit Indian growth channels.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {outputPreview.map((item, index) => (
              <div
                key={item}
                className="studio-output-card-dark px-4 py-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                  {`0${index + 1}`}
                </p>
                <p className="mt-2 text-sm font-medium text-white">{item}</p>
              </div>
            ))}
          </div>

          <div className="studio-output-card-dark mt-6 p-4">
            <p className="text-sm font-medium text-slate-200">Pro tip</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Strong audience, city, and goal inputs usually produce the best headline,
              platform, and rupee budget recommendations.
            </p>
          </div>
        </aside>
      </div>

      <div className="flex flex-col gap-4 border-t border-slate-200/70 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-medium text-slate-800">
            Generate structured campaign output with one click
          </p>
          <p className="mt-1 text-sm text-slate-500">
            The result will render into premium cards automatically.
          </p>
        </div>

        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {isSubmitting ? "Generating campaign..." : "Generate campaign"}
        </button>
      </div>
    </form>
  );
}
