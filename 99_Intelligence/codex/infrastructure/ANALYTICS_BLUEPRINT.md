# 📊 Zen Template: Analytics & Tracking Blueprint
> Version: 1.0 | Date: 2025-12-31 | Status: Research Complete

---

## 🏗️ ARCHITECTURE: The Incubator Data Lake

```
┌─────────────────────────────────────────────────────────────────────┐
│                        INCUBATOR DATA HUB                           │
│                     (Cabyz-Operated Backend)                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐            │
│  │  zen-test   │    │    WLF      │    │   Clonar    │  ... more  │
│  │  (apps/app) │    │  (project)  │    │  (project)  │            │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘            │
│         │                  │                   │                    │
│         └──────────────────┼───────────────────┘                   │
│                            ▼                                        │
│                   ┌─────────────────┐                              │
│                   │    SEGMENT      │ ← Central Data Router         │
│                   │  (Client SDK)   │   One integration point       │
│                   └────────┬────────┘                              │
│                            │                                        │
│         ┌─────────────────┼─────────────────┐                      │
│         ▼                 ▼                  ▼                      │
│  ┌────────────┐   ┌────────────┐    ┌────────────┐                │
│  │  PostHog   │   │ Meta Pixel │    │  GA4 / GTM │   + Others     │
│  │ (Product)  │   │ (Ads/CAPI) │    │ (Google)   │                │
│  └────────────┘   └────────────┘    └────────────┘                │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🎯 WHY THIS ARCHITECTURE?

### The Problem
- Each new project = re-implementing tracking
- Pixel fatigue (Meta, Google, TikTok, Twitter...)
- Privacy regulations changing constantly
- No unified view across incubator projects

### The Solution: Segment as Central Router
1. **One SDK** - Apps only integrate Segment
2. **One Schema** - Consistent event naming
3. **Backend routing** - Segment sends to all pixels
4. **Easy switches** - Enable/disable destinations without code

---

## 🛠️ IMPLEMENTATION BLUEPRINT

### Phase 1: PostHog (Product Analytics) - 20 min

**Install in apps/app:**
```bash
cd apps/app
pnpm add posthog-js
```

**Create tracking utility:**
```typescript
// apps/app/app/lib/analytics.ts
import posthog from 'posthog-js';

const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY;
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com';

export function initAnalytics() {
  if (typeof window !== 'undefined' && POSTHOG_KEY) {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      capture_pageview: false, // We'll handle this manually in RR7
      persistence: 'localStorage',
    });
  }
}

export function trackPageView(url: string) {
  posthog.capture('$pageview', { $current_url: url });
}

export function trackEvent(event: string, properties?: Record<string, unknown>) {
  posthog.capture(event, properties);
}

export function identifyUser(userId: string, traits?: Record<string, unknown>) {
  posthog.identify(userId, traits);
}
```

**Integrate in root.tsx:**
```typescript
// apps/app/app/root.tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { initAnalytics, trackPageView } from './lib/analytics';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (/* ... */);
}
```

### Phase 2: Segment Integration (Central Router) - 30 min

**Why Segment:**
- One SDK to rule them all
- Backend handles all pixel forwarding
- No code changes when adding new destinations

**Install:**
```bash
cd apps/app
pnpm add @segment/analytics-next
```

**Enhanced analytics.ts with Segment:**
```typescript
// apps/app/app/lib/analytics.ts
import { AnalyticsBrowser } from '@segment/analytics-next';

const SEGMENT_KEY = import.meta.env.VITE_SEGMENT_WRITE_KEY;

let analytics: AnalyticsBrowser | null = null;

export async function initAnalytics() {
  if (typeof window !== 'undefined' && SEGMENT_KEY) {
    const [response] = await AnalyticsBrowser.load({ writeKey: SEGMENT_KEY });
    analytics = response;
  }
}

export function trackPageView(url: string, title: string) {
  analytics?.page({ url, title });
}

export function trackEvent(event: string, properties?: Record<string, unknown>) {
  analytics?.track(event, properties);
}

export function identifyUser(userId: string, traits?: Record<string, unknown>) {
  analytics?.identify(userId, traits);
}
```

### Phase 3: Meta Pixel via Segment (Backend-First) - 15 min

**In Segment Dashboard (not code):**
1. Go to Destinations → Add Destination
2. Search "Facebook Conversions API"
3. Add your Pixel ID + Access Token
4. Enable events: PageView, Purchase, Lead, etc.

**Benefits:**
- Server-side tracking (bypasses ad blockers)
- Automatic deduplication
- No Meta SDK on frontend = faster page load

### Phase 4: Event Schema (Critical for Scale) - 10 min

**Create standard event names for all incubator projects:**

```typescript
// packages/core/src/analytics/events.ts
export const EVENTS = {
  // Page/Screen
  PAGE_VIEWED: 'Page Viewed',
  
  // User
  USER_SIGNED_UP: 'User Signed Up',
  USER_LOGGED_IN: 'User Logged In',
  USER_LOGGED_OUT: 'User Logged Out',
  
  // Product
  FEATURE_USED: 'Feature Used',
  BUTTON_CLICKED: 'Button Clicked',
  
  // Conversion
  TRIAL_STARTED: 'Trial Started',
  SUBSCRIPTION_STARTED: 'Subscription Started',
  PURCHASE_COMPLETED: 'Purchase Completed',
  
  // Marketing
  CTA_CLICKED: 'CTA Clicked',
  FORM_SUBMITTED: 'Form Submitted',
  NEWSLETTER_SUBSCRIBED: 'Newsletter Subscribed',
} as const;

export type EventName = typeof EVENTS[keyof typeof EVENTS];
```

---

## 📋 INCUBATOR TRACKING CHECKLIST

### Per-Project Setup (Copy this for each new project)

- [ ] **PostHog Project Created** → Get `VITE_POSTHOG_KEY`
- [ ] **Segment Source Created** → Get `VITE_SEGMENT_WRITE_KEY`
- [ ] **Meta Pixel Connected** → In Segment Destinations
- [ ] **GA4 Connected** → In Segment Destinations (if needed)
- [ ] **Event Schema Applied** → Using standard event names
- [ ] **Env Vars Added** → To deploy.json and .env

### Environment Variables Template
```env
# Analytics (add to apps/app/.env and deploy.json)
VITE_POSTHOG_KEY=phc_xxx
VITE_POSTHOG_HOST=https://app.posthog.com
VITE_SEGMENT_WRITE_KEY=xxx
```

---

## 🔧 QUICK SETUP: 5-Minute Version

If you want tracking NOW without the full architecture:

**1. PostHog Cloud (Free tier):**
```bash
# Just add this to apps/app/app/root.tsx
<script async src="https://app.posthog.com/static/array.js"></script>
<script>
  posthog.init('YOUR_KEY', {api_host: 'https://app.posthog.com'});
</script>
```

**2. Meta Pixel (Basic):**
```html
<!-- In apps/app/app/root.tsx <head> -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

---

## 🎯 RECOMMENDED SEQUENCE

1. **Now:** Add PostHog (free, 1M events/mo)
2. **Week 1:** Add Segment when you have 2+ destinations
3. **Week 2:** Connect Meta Pixel via Segment CAPI
4. **Ongoing:** All new destinations go through Segment

---

## 📚 RESOURCES

- [PostHog + Segment Integration](https://posthog.com/docs/cdp/segment)
- [Segment + Meta CAPI Setup](https://segment.com/docs/connections/destinations/catalog/facebook-conversions-api/)
- [Meta Conversions API Guide](https://developers.facebook.com/docs/marketing-api/conversions-api/get-started)
- [n8n + PostHog Automation](https://n8n.io/integrations/posthog)
