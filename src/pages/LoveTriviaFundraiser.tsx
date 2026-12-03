import logoHorizontal from "@/assets/logo-horizontal.png";

// LOVE Trivia — Fundraiser Edition. Route: /love-trivia-fundraiser
// Standalone landing page (own header/footer, no SiteNav), built from Lakshmi's design.
// Price pills in "How it raises money" are placeholders until she sets numbers.

const PLAN_HREF =
  "mailto:info@howtodatehumans.com?subject=LOVE%20Trivia%20fundraiser";
const TEAMS_HREF = "/love-trivia-organizations";

// Instrument Serif without the site's auto-coral italics (this page sets its own em colors)
const serif = "font-['Instrument_Serif',Georgia,serif] font-normal";
const eyebrow = "text-xs font-medium uppercase tracking-[.08em]";
const pill = "inline-block rounded-full font-semibold no-underline transition-colors";

const HeartPath = () => (
  <path d="M50 88 C20 66 2 48 2 28 C2 13 14 2 28 2 C38 2 46 8 50 16 C54 8 62 2 72 2 C86 2 98 13 98 28 C98 48 80 66 50 88 Z" />
);

// Simple drawn icons standing in for icon-1/2/3.png until the real art is added
const IconTables = () => (
  <svg viewBox="0 0 112 112" className="w-28 h-28" aria-hidden="true">
    <circle cx="56" cy="56" r="54" fill="#EAACCF" />
    <circle cx="56" cy="60" r="18" fill="#F7F6F4" stroke="#200603" strokeWidth="2" />
    {[0, 72, 144, 216, 288].map((deg) => {
      const r = (deg * Math.PI) / 180;
      return (
        <circle key={deg} cx={56 + 32 * Math.sin(r)} cy={60 - 32 * Math.cos(r)} r="7" fill="#200603" />
      );
    })}
  </svg>
);

const IconRound = () => (
  <svg viewBox="0 0 112 112" className="w-28 h-28" aria-hidden="true">
    <circle cx="56" cy="56" r="54" fill="#EAACCF" />
    <text x="56" y="76" textAnchor="middle" fontFamily="'Instrument Serif', Georgia, serif" fontSize="58" fill="#200603">?</text>
    <svg x="66" y="22" width="26" height="24" viewBox="0 0 100 90" fill="#E4481A"><HeartPath /></svg>
  </svg>
);

const IconConnection = () => (
  <svg viewBox="0 0 112 112" className="w-28 h-28" aria-hidden="true">
    <circle cx="56" cy="56" r="54" fill="#EAACCF" />
    <svg x="22" y="34" width="44" height="40" viewBox="0 0 100 90" fill="#200603"><HeartPath /></svg>
    <svg x="46" y="40" width="44" height="40" viewBox="0 0 100 90" fill="#E4481A"><HeartPath /></svg>
  </svg>
);

const whyItWorks = [
  {
    Icon: IconTables,
    title: "Every table brings new people",
    body: "Supporters build a team from their own friends and coworkers, so your room fills with people who've never heard of you yet.",
  },
  {
    Icon: IconRound,
    title: "Your cause gets its own round",
    body: "A custom round about your history, your issue and the people you serve. Guests learn your story by playing it.",
  },
  {
    Icon: IconConnection,
    title: "Connection keeps them giving",
    body: "People come back to the places where they made friends. A night built for connection turns one-time guests into a community.",
  },
];

const ways = [
  { title: "Tickets and tables", body: "Sell seats one by one or let supporters buy a whole table for their team.", tag: "[TICKET / TABLE PRICE]" },
  { title: "Sponsor a round", body: "Local businesses put their name on a round and get a moment on the mic.", tag: "[ROUND SPONSOR PRICE]" },
  { title: "Buy a hint", body: "Stuck on a question? Teams can buy a hint or a second chance, all night long.", tag: "[HINT PRICE]" },
  { title: "Give for the win", body: "A live giving moment before the final round, tied to what your mission needs most.", tag: "[YOUR GOAL]" },
];

const night = [
  { title: "Arrive and form tables", body: "Teams settle in, meet the table next door and pick a team name." },
  { title: "Love and friendship", body: "Stories and questions about how people find and keep each other." },
  { title: "Your mission round", body: "A custom round about your cause, history and impact." },
  { title: "Work and community", body: "What makes groups work, from rope-pulling experiments to neighborhoods." },
  { title: "Final round and winners", body: "The giving moment, the last question and bragging rights." },
];

const goodFit = [
  "A fresh alternative to the gala",
  "Young professional boards",
  "Donor appreciation nights",
  "Neighborhood and community groups",
  "Alumni associations",
  "Schools and PTAs",
];

const LoveTriviaFundraiser = () => {
  return (
    <div className="min-h-screen w-full bg-[#F7F6F4] text-[#200603] font-['Roboto',system-ui,sans-serif] [&_a:hover]:opacity-90">
      {/* Header */}
      <header className="max-w-[1240px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap gap-4 items-center justify-between">
        <a href="/" aria-label="How to Date Humans home">
          <img src={logoHorizontal} alt="How to Date Humans" className="h-12 w-auto" />
        </a>
        <nav className="flex gap-6 items-center flex-wrap">
          <a href="#raise" className="text-[15px] font-medium hover:text-[#E4481A]">How it raises money</a>
          <a href="#night" className="text-[15px] font-medium hover:text-[#E4481A]">The night</a>
          <a href={TEAMS_HREF} className="text-[15px] font-medium hover:text-[#E4481A]">For teams</a>
          <a href="#plan" className={`${pill} text-[15px] bg-[#E4481A] text-[#200603] px-6 py-3`}>Plan a fundraiser</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-12 pb-24 flex flex-wrap gap-16 items-center">
        <div className="flex-[1_1_440px] min-w-0 flex flex-col items-center gap-7">
          <div className="w-full max-w-[480px] flex flex-col gap-[18px]">
            <div className="h-[22px] bg-[#EAACCF]" />
            <div className={`${serif} flex items-center justify-center gap-1 text-[110px] sm:text-[160px] leading-[.8] tracking-[-0.02em]`} aria-label="LOVE">
              <span aria-hidden="true">L</span>
              <svg viewBox="0 0 100 90" className="w-[78px] h-[70px] sm:w-[112px] sm:h-[101px] mx-1" fill="#E4481A" aria-hidden="true"><HeartPath /></svg>
              <span aria-hidden="true">VE</span>
            </div>
            <div className="h-[22px] bg-[#EAACCF]" />
            <div className="text-center font-bold text-[32px] sm:text-[42px] tracking-[.42em] pl-[.42em] text-[#E4481A]">TRIVIA</div>
          </div>
          <span className="text-[13px] font-semibold tracking-[.14em] uppercase bg-[#200603] text-[#F7F6F4] px-[22px] py-2.5 rounded-full">Fundraiser edition</span>
        </div>
        <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-6">
          <p className={`${eyebrow} text-[#604E4B]`}>LOVE Trivia for nonprofits</p>
          <h1 className={`${serif} text-[clamp(44px,5vw,72px)] leading-[.98]`}>
            A fundraiser that raises money and <em>inspires hearts.</em>
          </h1>
          <p className="text-lg leading-7 max-w-[520px]">
            A ticketed trivia night built around your cause. Stories, a little education and real competition, in a room full of supporters who leave more connected to each other and to your mission.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#plan" className={`${pill} text-base bg-[#E4481A] text-[#200603] px-[30px] py-4`}>Plan a fundraiser</a>
            <a href="#raise" className={`${pill} text-base border border-[#200603] px-[29px] py-[15px] hover:bg-[#200603] hover:text-[#F7F6F4]`}>How it raises money</a>
          </div>
        </div>
      </section>

      {/* What is LOVE Trivia */}
      <section className="bg-[#EAACCF] border-t border-[#200603]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-24 flex flex-wrap gap-16">
          <div className="flex-[1_1_360px] min-w-0 flex flex-col gap-4">
            <span className={eyebrow}>What is LOVE Trivia?</span>
            <h2 className={`${serif} text-[clamp(36px,4vw,56px)] leading-none`}>Not your standard <em className="text-[#200603]">trivia night.</em></h2>
          </div>
          <div className="flex-[1_1_520px] min-w-0 flex flex-col gap-8">
            <p className={`${serif} text-[26px] sm:text-[30px] leading-[1.2]`}>
              LOVE Trivia isn't your standard trivia night. It's designed to shift hearts and remind us what it takes to build and grow relationships.
            </p>
            <div className="flex flex-col gap-3 border-t border-[#200603] pt-6">
              <span className="text-xs font-semibold uppercase tracking-[.08em]">As a fundraiser</span>
              <p className="text-lg leading-7">
                It's designed to showcase the heart of your mission, its people and how it all fits into the bigger picture of humanity. A mix of carefully sequenced questions, interactive elements and stories blended with competition make for a fundraiser that raises money and inspires hearts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why it works */}
      <section className="bg-white border-y border-[#200603]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[760px]">
            <span className={`${eyebrow} text-[#604E4B]`}>Why it works</span>
            <h2 className={`${serif} text-[clamp(36px,4vw,56px)] leading-none`}>Not another gala. <em>A night your donors talk about.</em></h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
            {whyItWorks.map(({ Icon, title, body }) => (
              <div key={title} className="flex flex-col gap-4">
                <Icon />
                <h3 className={`${serif} text-[30px] leading-[1.1]`}>{title}</h3>
                <p className="text-base leading-6">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it raises money */}
      <section id="raise" className="bg-[#200603] text-[#F7F6F4] scroll-mt-4">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[760px]">
            <span className={`${eyebrow} text-[#EAACCF]`}>How it raises money</span>
            <h2 className={`${serif} text-[clamp(36px,4.4vw,64px)] leading-none`}>
              More ways to give, <em className="text-[#EAACCF]">all built into the game.</em>
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
            {ways.map((w) => (
              <article key={w.title} className="bg-[#3A1F1B] rounded-3xl p-7 flex flex-col gap-3.5 min-h-[240px]">
                <svg viewBox="0 0 100 90" className="w-8 h-[29px]" fill="#EAACCF" aria-hidden="true"><HeartPath /></svg>
                <h3 className={`${serif} text-[30px] leading-[1.1]`}>{w.title}</h3>
                <p className="text-base leading-6 text-[#D9CFCC] grow">{w.body}</p>
                <span className="self-start text-sm font-semibold bg-[#EAACCF] text-[#200603] px-3.5 py-1.5 rounded-full">{w.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The night */}
      <section id="night" className="max-w-[1240px] mx-auto px-4 sm:px-8 py-24 flex flex-col gap-12 scroll-mt-4">
        <div className="flex flex-wrap gap-6 justify-between items-end">
          <h2 className={`${serif} text-[clamp(36px,4vw,56px)] leading-none max-w-[640px]`}>The shape of <em>the night</em></h2>
          <p className="text-base leading-6 text-[#604E4B] max-w-[380px]">
            Every answer is a story about relationships: how they work, why they matter, and what's at stake.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          {night.map((step, i) => (
            <div key={step.title} className="border-t border-[#200603] pt-5 flex flex-col gap-2.5">
              <span className={`${serif} text-[44px] leading-none text-[#E4481A]`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`${serif} text-[26px] leading-[1.1]`}>{step.title}</h3>
              <p className="text-[15px] leading-[22px]">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <span className={`${eyebrow} text-[#604E4B]`}>A good fit for</span>
          <div className="flex flex-wrap gap-2.5">
            {goodFit.map((g) => (
              <span key={g} className="text-[15px] font-medium bg-[#EEECE8] px-[18px] py-2.5 rounded-full">{g}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Team version */}
      <section className="bg-[#EAACCF] border-y border-[#200603]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-16 flex flex-wrap gap-8 items-center justify-between">
          <div className="flex flex-col gap-3 max-w-[680px]">
            <h2 className={`${serif} text-[clamp(30px,3.4vw,44px)] leading-[1.05]`}>Want this for your staff and board, too?</h2>
            <p className="text-[17px] leading-[26px]">
              LOVE Trivia for Organizations is a version built around your team's culture: what makes great teams work, and room to practice it.
            </p>
          </div>
          <a href={TEAMS_HREF} className={`${pill} text-base bg-[#200603] text-[#F7F6F4] px-[30px] py-4`}>See the team version</a>
        </div>
      </section>

      {/* Plan CTA */}
      <footer id="plan" className="bg-[#E4481A] text-[#200603]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-20 flex flex-wrap gap-8 items-center justify-between">
          <div className="flex flex-col gap-4 max-w-[680px]">
            <h2 className={`${serif} text-[clamp(36px,4vw,60px)] leading-none`}>Let's plan your <em className="text-[#200603]">night.</em></h2>
            <p className="text-lg leading-7">
              Tell us about your cause and your community. We'll shape the rounds and the fundraising around them.
            </p>
          </div>
          <a href={PLAN_HREF} className={`${pill} text-base bg-[#200603] text-[#F7F6F4] px-8 py-4`}>Plan a fundraiser</a>
        </div>
      </footer>
    </div>
  );
};

export default LoveTriviaFundraiser;
