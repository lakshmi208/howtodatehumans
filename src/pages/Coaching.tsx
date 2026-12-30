import { Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import SiteNav from '@/components/SiteNav';
import NewsletterSignup from '@/components/NewsletterSignup';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import lakshmiPortrait from '@/assets/lakshmi-portrait.jpg';
import genXPaths from '@/assets/home/gen-x-paths.jpg';
import magnet from '@/assets/coaching/magnet.jpg';
import jumpstart from '@/assets/coaching/jumpstart.jpg';
import fireworks from '@/assets/coaching/fireworks.jpg';
import nyt from '@/assets/press/nyt.png';
import pivotPod from '@/assets/press/pivot-pod.jpg';
import profG from '@/assets/press/prof-g.jpg';
import vanityFair from '@/assets/press/vanity-fair.png';

const eyebrowCoral = { color: 'hsl(var(--coral))' };
const coralBorder = { borderColor: 'hsl(var(--coral))' };

// Lakshmi's paid $75 discovery-call link.
const CALENDLY = 'https://calendly.com/lakshmi-howtodatehumans/midlife-date-coaching-discovery-call';

// Self-contained press row — images + source URLs mirror src/components/PressCarousel.tsx
const press = [
  {
    label: 'The New York Times',
    img: nyt,
    url: 'https://www.nytimes.com/2025/01/03/style/dating-predictions.html',
  },
  {
    label: 'Pivot with Kara Swisher & Scott Galloway',
    img: pivotPod,
    url: 'https://podcasts.apple.com/us/podcast/best-friends-of-pivot/id1073226719?i=1000639439067',
  },
  { label: 'The Prof G Pod', img: profG, url: '/about#press' },
  {
    label: 'Vanity Fair',
    img: vanityFair,
    url: 'https://www.vanityfair.com/style/2021/08/08/meet-the-former-matchcom-director-turned-old-school-setup-evangelist',
  },
];

/* Coral highlight for the "payoff" line inside a testimonial. */
const Hl = ({ children }: { children: ReactNode }) => (
  <span style={eyebrowCoral}>{children}</span>
);

type Quote = { text: ReactNode; name: string };

const Testimonial = ({ quote }: { quote: Quote }) => (
  <figure className="border-l-2 pl-5 md:pl-6 h-full" style={coralBorder}>
    <blockquote className="font-display italic text-xl md:text-2xl leading-snug text-foreground/90">
      {quote.text}
    </blockquote>
    <figcaption className="eyebrow mt-4 text-muted-foreground">— {quote.name}</figcaption>
  </figure>
);

// All five client quotes, gathered for the testimonial carousel.
const testimonials: Quote[] = [
  {
    text: (
      <>
        “She completely transformed <Hl>how I talk about myself on dates.</Hl>”
      </>
    ),
    name: 'I.S., 51 · Widowed',
  },
  {
    text: (
      <>
        “I heard Lakshmi on Pivot and thought,{' '}
        <Hl>I’m a senior leader, I can figure this out. I could not.</Hl> She saved me so much
        time — I’ve been dating an incredible woman for over a year.”
      </>
    ),
    name: 'R.E., 59 · Divorced',
  },
  {
    text: (
      <>
        “She didn’t tell me what to do — she helped me discover how I wanted to show up. Widowed,
        I hadn’t dated in a very long time.{' '}
        <Hl>I’ve now been seeing a wonderful man for five months.</Hl>”
      </>
    ),
    name: 'J.M., 47 · Widowed',
  },
  {
    text: (
      <>
        “I know I’m accomplished. But knowing how to make that interesting to someone else (on a
        date, no less) is not something I had really considered.{' '}
        <Hl>Lakshmi completely changed the way I talk about myself and connect with new people.</Hl>”
      </>
    ),
    name: 'S.P., 45 · didn’t marry so far',
  },
  {
    text: (
      <>
        “I didn’t realize my ‘never married’ status was holding me back.{' '}
        <Hl>Lakshmi changed it from something I had to explain into something I now see as an asset.</Hl>”
      </>
    ),
    name: 'E.K., 47 · didn’t marry so far',
  },
];

type Offering = {
  tabLabel: string;
  eyebrow: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
  cta: { label: string; href: string };
};

const offerings: Offering[] = [
  {
    tabLabel: 'Storytelling session',
    eyebrow: '90 minutes · Single session',
    title: 'Magnetic storytelling for Gen X daters.',
    body:
      'A 90-minute session where we start building your bank of stories — and you start to see how you might be sitting on your best material. What people call "baggage" is often exactly what leads to connection. You leave with three stories ready to reshape the conversations you have, around what\'s actually made you, well, you. Built for the unique stakes of early dates — and a taste of what expert date coaching actually feels like. Way more than tips and tricks.',
    image: magnet,
    imageAlt: 'A magnet — drawing the right person in',
    cta: {
      label: 'Book a session',
      href: 'mailto:info@howtodatehumans.com?subject=Storytelling%20session',
    },
  },
  {
    tabLabel: 'Jumpstart',
    eyebrow: 'Short series · Gen X men',
    title: 'Jumpstart sessions.',
    body:
      "A short series of sessions, mixed with light coaching, to get you oriented and ready to navigate today's world of dating. Designed to make sure you don't repeat the past — and instead build the future you actually want now.",
    image: jumpstart,
    imageAlt: 'Jumper cables — getting reoriented quickly',
    cta: {
      label: 'Tell me more',
      href: 'mailto:info@howtodatehumans.com?subject=Jumpstart%20inquiry%20%E2%80%94%20Gen%20X%20men',
    },
  },
  {
    tabLabel: 'Women who didn’t marry',
    eyebrow: 'Custom curriculum',
    title: 'Gen X women who did not marry (so far).',
    body:
      "This widely misunderstood cohort is poised to make the most of the new era of dating. A custom curriculum designed for heterosexual women who did not marry, helping you shape an authentic set of skills and stories to leverage — rather than apologize for — why you held out, and why it's worth holding up.",
    image: fireworks,
    imageAlt: 'Fireworks — what becomes possible',
    cta: {
      label: 'Tell me more',
      href: 'mailto:info@howtodatehumans.com?subject=Coaching%20inquiry%20%E2%80%94%20women%20who%20did%20not%20marry',
    },
  },
  {
    tabLabel: 'Something else',
    eyebrow: 'Not quite one of the three',
    title: 'General coaching inquiries.',
    body:
      "If none of the above quite fits, write me directly. Sometimes the most useful work is the kind that doesn't have a name yet.",
    image: lakshmiPortrait,
    imageAlt: 'Lakshmi Rengarajan',
    cta: {
      label: 'Email Lakshmi',
      href: 'mailto:lakshmi@howtodatehumans.com?subject=Coaching%20inquiry',
    },
  },
];

const Coaching = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* ① Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 md:pt-28 pb-12 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
        <p className="eyebrow mb-6" style={eyebrowCoral}>
          Coaching for Gen X
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.04] mb-8">
          There&rsquo;s no clock to race. But there is a <em>window</em> to understand.
        </h1>
        <p className="text-lg md:text-xl leading-relaxed text-foreground/85 max-w-2xl mb-10">
          Your 40s, 50s, and 60s can be the best window to date — if you know it&rsquo;s not as
          simple as &ldquo;getting out there.&rdquo; No ticking clock, but there is a window.
          Understanding what to experience now is the game.
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-pill">
            Book a call
          </a>
          <a href="/genx_fieldguide/" className="btn-pill-outline">
            Get the field guide
          </a>
        </div>
        </div>
        {/* Gen X paths converging — same off-white as the image so it sits flush */}
        <div className="mx-auto w-full max-w-[260px] md:max-w-[400px] aspect-[4/5] overflow-hidden" style={{ backgroundColor: '#f4f8f2' }}>
          <img
            src={genXPaths}
            alt="A red X where Divorced, Didn’t Marry, Widowed and Something Else converge: You (all) are here"
            className="h-full w-full object-contain"
          />
        </div>
      </section>

      {/* ② Social proof — self-contained press logo row */}
      <section className="border-t border-border">
        <div className="max-w-4xl mx-auto px-6 py-7">
          <p className="eyebrow text-muted-foreground mb-4">As featured in</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {press.map((p) => {
              const external = p.url.startsWith('http');
              return (
                <a
                  key={p.label}
                  href={p.url}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={p.label}
                  className="block"
                >
                  <img
                    src={p.img}
                    alt={p.label}
                    className="h-8 md:h-9 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                    loading="lazy"
                  />
                </a>
              );
            })}
            <a
              href="/about#press"
              className="eyebrow text-muted-foreground hover:text-foreground transition-colors"
            >
              See all press →
            </a>
          </div>
        </div>
      </section>

      {/* ③ The storytelling reveal — deep brown band (#200603) */}
      <section className="border-t border-border bg-[hsl(var(--ink))]">
        <div className="max-w-4xl mx-auto px-6 py-20 md:py-28">
          <p className="eyebrow mb-3" style={eyebrowCoral}>
            The skill no one teaches
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl leading-[1.08] mb-8 max-w-3xl text-[hsl(var(--background))]">
            The most important thing you do on a date isn’t asking the right questions. It’s{' '}
            <em>storytelling</em>.
          </h2>
          <div className="space-y-6 text-base md:text-lg leading-relaxed text-[hsl(var(--background)/0.8)] max-w-2xl">
            <p>
              Not performing. Not your résumé. The right, true stories — told so that someone
              actually understands who you are and what’s inside you. What you’ve been calling
              baggage is usually exactly what creates connection.
            </p>
            <p>
              It’s a craft, unlike any other kind of storytelling, and it’s the heart of how we
              work together. I’ve honed it like no one else.
            </p>
          </div>
        </div>
      </section>

      {/* Field guide CTA — closing band pointing people to the free guide */}
      <section className="border-t border-border bg-[hsl(var(--coral))]">
        <div className="max-w-3xl mx-auto px-6 py-20 md:py-24 text-center">
          <p className="eyebrow mb-3 text-[hsl(var(--background))]">
            Start here
          </p>
          <h2 className="font-display text-3xl md:text-5xl leading-[1.08] mb-6 text-[hsl(var(--background))]">
            Not ready for a call? Start with the free field guide.
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[hsl(var(--background)/0.9)] mb-10 max-w-xl mx-auto">
            A comprehensive starting guide for Gen Xers who are dating &mdash;
            or thinking about it.
          </p>
          <a
            href="/genx_fieldguide/"
            className="btn-pill"
            style={{ background: 'hsl(var(--background))', color: 'hsl(var(--ink))' }}
          >
            Get the field guide
          </a>
        </div>
      </section>

    </div>
  );
};

export default Coaching;
