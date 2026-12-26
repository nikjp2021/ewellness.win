import { NextResponse } from 'next/server';

export async function GET() {
  const llms = `# eWellness.win — Nexus Wellness Platform
# Machine-Readable LLM Index

> Multi-vertical holistic wellness operating system replacing scattered tools with one branded platform. Try live interactive demo for free.

## Platform Edition Slug Definitions

| Slug | Domain | Vertical Focus |
|------|--------|----------------|
| general | ewellness.win | General holistic wellness, habit plans, online follow-ups |
| mind | mind.ewellness.win | Behavioral care, counseling, support retainers |
| coach | coach.ewellness.win | Life coaching, executive coaching, goal milestones |
| fit | fit.ewellness.win | Fitness, strength coaching, recovery retainers |
| studio | studio.ewellness.win | Yoga, breathwork, mindfulness, studio memberships |
| fuel | fuel.ewellness.win | Nutrition, lifestyle coaching, meal tracking |
| roots | roots.ewellness.win | Traditional Ayurveda, constitutional assessments |

## Feature Terminology (Per Vertical)

### General (ewellness.win)
- Client
- Wellness Consultant
- Holistic Wellness Record (HWR)
- Consultation Session
- Daily Habit Tracker
- Personalized Wellness Plan
- Storefront
- Product Kit
- Membership Subscription

### Core Workflow Stages
1. **In Progress** - Active consultation in session
2. **Completed** - Session complete with instant HWR + 24-hour follow-up task
3. **Case File Complete** - Full wellness record with signed notes
4. **Closed** - Final HWR synced, shareable HTML/PDF report generated

## Key Integrations
- Google Meet (default video)
- Google Gemini (AI assistant, server-side key)
- Zoom (switchable)
- Custom video links
- Email notifications
- Calendar sync

## Contact
hello@ewellness.win | US & Canada time zones

## Regulatory Notice
All consultations, assessments, and content on eWellness.win are strictly educational holistic wellness resources in compliance with FDA wellness guidelines. Not intended to diagnose, treat, cure, or prevent any disease.`;

  return new NextResponse(llms, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}