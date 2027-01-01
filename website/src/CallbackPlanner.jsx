import React, { useRef, useState } from 'react';

export const callbackQuestions = [
  ['capture', 'What happens when you miss a call?', [['voicemail', 'It goes to voicemail'], ['answering', 'An assistant or answering service takes details'], ['nothing', 'No consistent process']]],
  ['owner', 'Who calls the homeowner back?', [['owner', 'The owner'], ['office', 'An office team member'], ['sales', 'A salesperson or estimator'], ['unassigned', 'Nobody is clearly assigned']]],
  ['timing', 'How quickly can your team respond during staffed hours?', [['15', 'Within 15 minutes'], ['60', 'Within an hour'], ['day', 'By the end of the business day'], ['uncertain', 'It varies / not sure']]],
  ['tracking', 'Where do you track inquiries and open estimates?', [['crm', 'A CRM'], ['sheet', 'A spreadsheet'], ['notes', 'Texts, email or notes'], ['none', 'We do not have one place']]],
];

export function buildCallbackPlan(answers) {
  if (!callbackQuestions.every(([key, , options]) => options.some(([value]) => value === answers[key]))) return null;
  const owner = { owner: 'the owner', office: 'an office team member', sales: 'a salesperson or estimator', unassigned: 'a named primary callback owner and a backup' }[answers.owner];
  const timing = { '15': 'within 15 minutes during staffed hours', '60': 'within one hour during staffed hours', day: 'by the end of the business day', uncertain: 'within a response window your team agrees it can reliably meet' }[answers.timing];
  return [
    ['Capture the inquiry', answers.capture === 'answering' ? 'Keep your existing intake. Check that it records the homeowner’s name, callback number, property address, reason for calling and preferred contact time.' : 'Start with a consistent intake checklist for voicemail callbacks or an approved assistant: name, callback number, property address, reason for calling and preferred contact time.'],
    ['Assign a real person', `Assign each inquiry to ${owner}. Make ownership visible and name a backup when that person is unavailable.`],
    ['Set the callback window', `Aim to call back ${timing}. For after-hours inquiries, state when the next staffed callback window begins. Avoid promising immediate service unless your team can provide it.`],
    ['Track the next action', answers.tracking === 'crm' ? 'Use your existing CRM to record the inquiry, assigned person, callback due time, contact attempts, estimate stage and next action.' : answers.tracking === 'sheet' ? 'Keep one shared tracker with the inquiry, assigned person, callback due time, contact attempts, estimate stage and next action.' : 'Create one shared tracker before adding automation. Record the inquiry, assigned person, callback due time, contact attempts, estimate stage and next action.'],
    ['Close the loop', 'Record whether contact was made and agree on the next step with the homeowner. Review overdue callbacks daily. Any assistant should follow your approved escalation rules; your team handles pricing, scope and urgent decisions.'],
  ];
}

const buttonClass = 'inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300';

export default function CallbackPlanner() {
  const [answers, setAnswers] = useState({});
  const [plan, setPlan] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');
  const resultRef = useRef(null);
  const planText = plan ? `My MidSize AI Callback Plan\n\n${callbackQuestions.map(([key, label, options]) => `${label} ${options.find(([value]) => value === answers[key])?.[1]}`).join('\n')}\n\n${plan.map(([title, body], index) => `${index + 1}. ${title}\n${body}`).join('\n\n')}\n\nSuggested workflow only; no call answering or automation has been activated.` : '';

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(planText);
      setCopyStatus('Plan copied. Paste it into your workflow-review request or share it with your team.');
    } catch {
      setCopyStatus('Copy is unavailable in this browser. Select and copy the plan text below.');
    }
  }

  return (
    <section id="callback-plan" aria-labelledby="callback-plan-title" className="scroll-mt-28 border-t border-amber-400/20 bg-slate-900/50 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-300">Four quick questions · No email required</p>
        <h2 id="callback-plan-title" className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">AI answers. Your people build the relationship.</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">See your callback plan: who responds, when they call and how your team keeps the next step visible.</p>
        <form className="mt-8" onSubmit={(event) => {
          event.preventDefault();
          const next = buildCallbackPlan(answers);
          if (!next) return;
          setPlan(next);
          setCopyStatus('');
          requestAnimationFrame(() => resultRef.current?.focus());
        }}>
          <div className="grid gap-5 sm:grid-cols-2">
            {callbackQuestions.map(([key, label, options]) => <label key={key} className="block rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <span className="font-semibold text-white">{label}</span>
              <select required name={key} value={answers[key] || ''} onChange={(event) => { setAnswers({ ...answers, [key]: event.target.value }); setPlan(null); setCopyStatus(''); }} className="mt-3 min-h-12 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-3 text-white focus:outline focus:outline-2 focus:outline-amber-300">
                <option value="" disabled>Choose an answer</option>
                {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
            </label>)}
          </div>
          <button className={`${buttonClass} mt-6 w-full bg-amber-400 text-slate-950 hover:bg-amber-300 sm:w-auto`} type="submit">See My Callback Plan</button>
          <p className="mt-3 text-sm text-slate-400">Your answers stay on this page and are not sent to MidSize AI. This tool does not activate call answering or automation.</p>
        </form>
        {plan && <div ref={resultRef} tabIndex={-1} aria-labelledby="callback-result-title" className="mt-8 rounded-2xl border border-amber-400/40 bg-slate-950 p-5 focus:outline focus:outline-2 focus:outline-amber-300 sm:p-8">
          <h3 id="callback-result-title" className="text-2xl font-bold text-white">Your suggested callback plan</h3>
          <ol className="mt-6 space-y-5">{plan.map(([title, body], index) => <li key={title}><h4 className="font-bold text-amber-300">{index + 1}. {title}</h4><p className="mt-2 leading-relaxed text-slate-300">{body}</p></li>)}</ol>
          <p className="mt-6 text-sm text-slate-400">Start with one call type. Test intake, assignment and a real-person callback before launch. A clearer process may be enough; AI is optional.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={copyPlan} className={`${buttonClass} border border-slate-600 text-white hover:bg-slate-800`}>Copy My Plan</button>
            <a href="https://apply.midsizeai.com/application?utm_source=midsizeai.com&utm_medium=callback_planner&utm_campaign=workflow_review&utm_content=callback_plan" className={`${buttonClass} bg-amber-400 text-slate-950 hover:bg-amber-300`}>Have Mark Review My Plan →</a>
          </div>
          <p className="mt-3 text-sm text-slate-400">Copy your plan before opening the review form and paste it into your request. Answers do not transfer automatically.</p>
          <p role="status" className="mt-3 text-sm text-amber-200">{copyStatus}</p>
          {copyStatus.startsWith('Copy is unavailable') && <textarea readOnly aria-label="Your callback plan to copy" value={planText} rows={12} className="mt-3 w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white" onFocus={(event) => event.target.select()} />}
        </div>}
      </div>
    </section>
  );
}
