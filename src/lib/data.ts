import { Brain, Layers, Rocket, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import type { Feature, Metric, NavigationLink, PricingPlan, SignalBar, Testimonial, WorkflowStep } from '@/types';

export const navigationLinks: NavigationLink[] = [
  { label: 'Product', href: '#product' },
  { label: 'Results', href: '#results' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pricing', href: '#pricing' },
];

export const heroHighlights: string[] = [
  'No-code sections with designer-grade polish',
  'AI-guided messaging and launch checklists',
  'Client-side waitlist memory with localStorage',
];

export const trustedBy: string[] = ['NOVA', 'KITE', 'ORBIT', 'LUMEN', 'ATLAS'];

export const features: Feature[] = [
  {
    title: 'AI-mapped launch paths',
    description: 'Turn a rough idea into headline options, proof points, sections, and launch tasks without opening ten tools.',
    icon: Sparkles,
    accent: 'from-fuchsia-500/25 via-pink-500/10 to-transparent text-fuchsia-100 ring-fuchsia-300/25',
  },
  {
    title: 'Brand brain built in',
    description: 'Keep tone, audience, and visual rhythm aligned so every block feels like it belongs to one premium product.',
    icon: Brain,
    accent: 'from-cyan-500/25 via-sky-500/10 to-transparent text-cyan-100 ring-cyan-300/25',
  },
  {
    title: 'Modular bento sections',
    description: 'Stack hero panels, metric cards, feature grids, pricing, and social proof into a page that feels custom.',
    icon: Layers,
    accent: 'from-violet-500/25 via-indigo-500/10 to-transparent text-violet-100 ring-violet-300/25',
  },
  {
    title: 'Trust signals everywhere',
    description: 'Add security, uptime, quality checks, and compliance-friendly copy that helps visitors say yes faster.',
    icon: ShieldCheck,
    accent: 'from-emerald-500/25 via-teal-500/10 to-transparent text-emerald-100 ring-emerald-300/25',
  },
  {
    title: 'Fast interactions',
    description: 'Tiny motion details, glow states, and responsive layouts make the page feel alive on every device.',
    icon: Zap,
    accent: 'from-amber-500/25 via-orange-500/10 to-transparent text-amber-100 ring-amber-300/25',
  },
  {
    title: 'Launch-ready exports',
    description: 'The entire experience is static, Vite-powered, Docker-ready, and easy to deploy behind a simple SPA fallback.',
    icon: Rocket,
    accent: 'from-rose-500/25 via-red-500/10 to-transparent text-rose-100 ring-rose-300/25',
  },
];

export const metrics: Metric[] = [
  { value: '4.8x', label: 'more launch momentum', detail: 'Teams move from idea to polished page in a single focused session.' },
  { value: '72%', label: 'less design drift', detail: 'Reusable patterns keep spacing, colors, and hierarchy consistent.' },
  { value: '12k+', label: 'micro-interactions', detail: 'Every hover, glow, and transition is tuned for a premium feel.' },
];

export const signalBars: SignalBar[] = [
  { label: 'Story clarity', value: '94%', widthClass: 'w-11/12', colorClass: 'bg-gradient-to-r from-cyan-300 to-blue-500' },
  { label: 'Visual energy', value: '88%', widthClass: 'w-4/5', colorClass: 'bg-gradient-to-r from-fuchsia-300 to-purple-500' },
  { label: 'Conversion intent', value: '81%', widthClass: 'w-3/4', colorClass: 'bg-gradient-to-r from-emerald-300 to-teal-500' },
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: 'Drop in the idea',
    description: 'Start with a product sentence, launch goal, or campaign theme. The page framework shapes the story around it.',
  },
  {
    step: '02',
    title: 'Tune the vibe',
    description: 'Pick bold gradients, glass panels, trust signals, and motion accents that make the landing page feel memorable.',
  },
  {
    step: '03',
    title: 'Capture demand',
    description: 'Collect early interest locally in the browser today, then connect a backend later when the product is ready.',
  },
];

export const showcasePills: string[] = ['Realtime briefs', 'Bento layouts', 'Glow buttons', 'Local waitlist', 'SPA routing'];

export const testimonials: Testimonial[] = [
  {
    quote: 'The prototype felt expensive before we wrote a line of backend code. It gave our launch the confidence boost we needed.',
    name: 'Mira Chen',
    role: 'Founder, Lumen Labs',
  },
  {
    quote: 'The page has the right mix of energy and clarity. Investors understood the product in the first scroll.',
    name: 'Jon Bell',
    role: 'Growth Lead, Orbit',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'A polished single-page launch for ideas, demos, and weekend projects.',
    features: ['Cool responsive landing page', 'Local waitlist capture', 'Docker and nginx ready'],
    cta: 'Start free',
  },
  {
    name: 'Studio',
    price: '$19',
    period: 'per project',
    description: 'For creators who want a premium product story and extra launch polish.',
    features: ['Everything in Starter', 'Priority design variants', 'Conversion-focused copy blocks', 'Advanced motion accents'],
    highlighted: true,
    cta: 'Reserve Studio',
  },
  {
    name: 'Scale',
    price: '$49',
    period: 'per launch',
    description: 'For teams preparing multiple campaigns and stakeholder-ready demos.',
    features: ['Everything in Studio', 'Reusable component system', 'Launch checklist framework', 'Team handoff notes'],
    cta: 'Talk to us',
  },
];
