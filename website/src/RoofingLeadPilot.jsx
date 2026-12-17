import React from 'react';

export default function RoofingLeadPilot() {
  return (
    <section id="roofing-lead-pilot" aria-labelledby="roofing-lead-pilot-title" className="scroll-mt-28 border-t border-slate-800 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Start with leads. Add support as you need it.</p>
        <h2 id="roofing-lead-pilot-title" className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">One roofing lead pilot. One clear starting point.</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">Choose one service area and one project type with us. Agree on what makes an inquiry billable, how it reaches your team, and what you can spend before a campaign starts. Pilot availability and pricing are confirmed in writing.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Define the fit', 'Bring your service-area ZIP codes, repair or replacement focus, weekly capacity, and the name of the person who responds to inquiries.'],
            ['Agree on the rules', 'Review the source, contact-permission details, price per valid lead, spending cap, exclusivity, duplicate window, invalid-lead credit process, and stop rules.'],
            ['Test, then measure', 'Before launch, test a fictional inquiry through delivery and acknowledgement. During the pilot, review valid leads, contact attempts, appointments, estimates, sold jobs, and acquisition cost.'],
          ].map(([title, body], index) => <article key={title} className="rounded-2xl border border-slate-700 bg-slate-900 p-6"><p className="text-sm font-bold text-amber-300">Step {index + 1}</p><h3 className="mt-3 text-xl font-bold text-white">{title}</h3><p className="mt-3 leading-relaxed text-slate-300">{body}</p></article>)}
        </div>
        <h3 className="mt-10 text-2xl font-bold text-white">Your growth services, under one roof.</h3>
        <p className="mt-3 max-w-3xl text-slate-300">Buy leads on their own, or ask MidSizeAI to scope the support your team needs. Each additional service has its own agreed deliverables and price.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Call handling', '/services/ai-receptionist-for-roofers', 'AI receptionist and approved human handoffs.'],
            ['Lead response', '/services/missed-call-recovery-for-roofers', 'Missed-call recovery and CRM follow-up.'],
            ['Estimate follow-up', '/services/estimate-follow-up-for-roofers', 'Keep proposals and next steps moving.'],
            ['Visibility and reputation', '/pricing/', 'Discuss reviews, website and ongoing marketing scope.'],
          ].map(([title, href, body]) => <a key={title} href={href} className="rounded-xl border border-slate-700 p-5 hover:border-amber-400"><h4 className="font-bold text-amber-300">{title} →</h4><p className="mt-2 text-sm text-slate-300">{body}</p></a>)}
        </div>
        <a href="https://apply.midsizeai.com/application?utm_source=midsizeai&utm_medium=website&utm_campaign=roofing_lead_pilot" className="mt-8 inline-flex rounded-xl bg-amber-400 px-7 py-4 font-bold text-slate-950 hover:bg-amber-300">Discuss a Roofing Lead Pilot</a>
        <p className="mt-4 text-sm text-slate-400">Opens our inquiry form. Include “Roofing lead pilot” and your service area in your message. An inquiry does not start a campaign or authorize charges. Leads do not guarantee appointments, jobs or revenue.</p>
      </div>
    </section>
  );
}
