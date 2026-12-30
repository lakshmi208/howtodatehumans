import { useEffect } from 'react';
import SiteNav from '@/components/SiteNav';

// Simple privacy policy for howtodatehumans.com.
// Linked from the field guide footer and intended as a plain, honest summary
// of what the site does with information. Edit the copy here directly.

const PAGE_TITLE = 'Privacy Policy — How to Date Humans';
const LAST_UPDATED = 'December 29, 2026';
const CONTACT_EMAIL = 'lakshmi@howtodatehumans.com';

const Privacy = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      <section className="max-w-3xl mx-auto px-6 pt-16 md:pt-24 pb-24">
        <p className="eyebrow mb-4" style={{ color: 'hsl(var(--coral))' }}>
          Privacy Policy
        </p>
        <h1 className="font-display text-4xl md:text-5xl leading-[1.1] mb-4">
          How this site handles your information.
        </h1>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="space-y-8 text-base md:text-lg leading-relaxed text-foreground/85">
          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              The short version
            </h2>
            <p>
              I run howtodatehumans.com as a small, independent site. I only
              collect the information you give me when you sign up for the
              newsletter or the field guide, I use it to send you what you asked
              for, and I don&rsquo;t sell it to anyone.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              What I collect
            </h2>
            <p className="mb-3">
              When you sign up for the field guide or newsletter, I collect what
              you enter in the form &mdash; typically your first name, email
              address, and whatever optional fields you fill out (city, age,
              which path brought you here, whether you work in the dating
              industry).
            </p>
            <p>
              I don&rsquo;t ask for or store payment information, government
              identifiers, or sensitive personal details on this site.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              Where it lives
            </h2>
            <p>
              Newsletter and field-guide sign-ups go to Kit (kit.com), the
              email tool I use to send you things. Kit has its own privacy
              policy, which you can read at{' '}
              <a
                href="https://kit.com/privacy"
                className="underline hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                kit.com/privacy
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              How I use it
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To send you the field guide, the newsletter, and related emails.</li>
              <li>
                To understand, in aggregate, who&rsquo;s reading &mdash; so I
                know what&rsquo;s useful.
              </li>
              <li>
                To occasionally reply to you personally if you wrote to me.
              </li>
            </ul>
            <p className="mt-3">
              I don&rsquo;t sell your information. I don&rsquo;t share your
              email with anyone else. I don&rsquo;t run targeted ad campaigns
              based on it.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              Cookies and analytics
            </h2>
            <p>
              The site may use basic analytics to understand traffic (how many
              people visited, which pages they read). This is aggregated and
              anonymous. No personal profile is built about you from your visit.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              Unsubscribing and removing your data
            </h2>
            <p>
              Every email I send has an unsubscribe link at the bottom. If
              you&rsquo;d like your information removed from my list entirely,
              email me at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline hover:text-foreground"
              >
                {CONTACT_EMAIL}
              </a>{' '}
              and I&rsquo;ll take care of it.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              Changes to this policy
            </h2>
            <p>
              If I update how the site handles information, I&rsquo;ll change
              the &ldquo;last updated&rdquo; date at the top of this page. I
              won&rsquo;t quietly change what I do with existing sign-ups.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-3 text-foreground">
              Questions
            </h2>
            <p>
              Email me at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline hover:text-foreground"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
