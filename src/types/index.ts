import type { LucideIcon } from 'lucide-react';

export type NavigationLink = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export type WorkflowStep = {
  step: string;
  title: string;
  description: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type SignalBar = {
  label: string;
  value: string;
  widthClass: string;
  colorClass: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};
