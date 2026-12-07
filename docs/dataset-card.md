# Synthetic dataset card

## Purpose

`src/data/marketSignals.ts` supplies a visually credible, reproducible dataset for demonstrating Briefly's analysis dashboard without presenting fabricated values as real-world facts.

## Contents

- 128 observations across eight quarters (Q1 2024–Q4 2025)
- Four EV segments: two-wheelers, three-wheelers, passenger EVs and commercial fleets
- Four evidence-source categories
- Modelled registrations, growth rate, charging-readiness index and confidence label

## Generation

Values are produced by the deterministic Mulberry32 pseudo-random generator using seed `20261207`. Segment baselines and quarterly trends are combined with bounded noise. Reloads and installations therefore produce identical values, making screenshots, tests and recruiter demonstrations repeatable.

## Responsible-use boundary

The data is synthetic and is labelled as such in the dashboard. It must not be described as Vahan, government or real company data. The evidence-backed market brief below the analysis uses real linked sources; the dashboard dataset exists only to demonstrate analytical product capabilities.
