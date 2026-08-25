import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout';

// Placeholder data — replace with real data from the backend once the
// transcription/structuring pipeline exists
const MOCK_NOTES = {
  title: 'Introduction to Economics - Week 1',
  date: 'Oct 24, 2026',
  duration: '1h 15m',
  tag: 'Economics 101',
  summary:
    'This introductory lecture covers the foundational principles of economics, focusing primarily on scarcity and opportunity cost as the core drivers of economic decision-making.',
  keyConcepts: [
    { term: 'Scarcity', detail: 'The fundamental economic problem of having unlimited wants and limited resources.' },
    { term: 'Opportunity Cost', detail: 'The value of the next best alternative given up when making a choice.' },
    { term: 'Microeconomics vs. Macroeconomics', detail: 'Micro focuses on individuals and firms; macro looks at the whole economy.' },
  ],
  definitions: [
    { term: 'Ceteris Paribus', detail: 'A Latin phrase meaning "all other things being equal."' },
    { term: 'Normative vs. Positive Economics', detail: 'Positive is fact-based; normative is value-based.' },
  ],
  actionItems: ['Read Chapter 1 & 2 in Mankiw', 'Complete Problem Set 1 by Friday'],
};

const MOCK_TRANSCRIPT = `[Transcript will appear here once the transcription pipeline is connected.]`;

function Notes() {
  const [activeTab, setActiveTab] = useState('notes');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const buildPlainTextNotes = () => {
    let text = `${MOCK_NOTES.title}\n\n`;
    text += `Summary:\n${MOCK_NOTES.summary}\n\n`;
    text += `Key Concepts:\n`;
    MOCK_NOTES.keyConcepts.forEach((c) => (text += `- ${c.term}: ${c.detail}\n`));
    text += `\nDefinitions:\n`;
    MOCK_NOTES.definitions.forEach((d) => (text += `- ${d.term}: ${d.detail}\n`));
    text += `\nAction Items:\n`;
    MOCK_NOTES.actionItems.forEach((a) => (text += `- ${a}\n`));
    return text;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildPlainTextNotes());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([buildPlainTextNotes()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${MOCK_NOTES.title.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-margin-mobile md:px-margin-desktop py-lg w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-lg">
          <div>
            <button
              className="flex items-center text-sm text-on-surface-variant hover:text-primary mb-sm"
              onClick={() => navigate('/upload')}
            >
              <span className="material-symbols-outlined text-[16px] mr-xs">arrow_back</span>
              Back to Library
            </button>
            <h1 className="text-3xl font-bold text-on-surface">{MOCK_NOTES.title}</h1>
            <div className="flex items-center gap-sm mt-xs text-on-surface-variant text-sm">
              <span className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span> {MOCK_NOTES.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[16px]">schedule</span> {MOCK_NOTES.duration}
              </span>
              <span>•</span>
              <span className="px-sm py-[2px] bg-secondary-container/50 rounded-full text-xs">{MOCK_NOTES.tag}</span>
            </div>
          </div>
          <div className="flex items-center gap-sm">
            <button
              className="px-md py-sm rounded-lg border border-outline-variant text-on-surface-variant hover:bg-gray-50 flex items-center gap-sm transition-all"
              onClick={handleCopy}
            >
              <span className="material-symbols-outlined text-[20px]">content_copy</span>
              {copied ? 'Copied!' : 'Copy to Clipboard'}
            </button>
            <button
              className="px-md py-sm rounded-lg bg-primary text-white hover:opacity-90 flex items-center gap-sm transition-all"
              onClick={handleDownload}
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              Download Notes
            </button>
          </div>
        </div>

        <div className="flex border-b border-outline-variant mb-lg">
          <button
            className={`px-lg py-sm font-medium border-b-2 -mb-[1px] ${
              activeTab === 'notes' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent'
            }`}
            onClick={() => setActiveTab('notes')}
          >
            Notes
          </button>
          <button
            className={`px-lg py-sm font-medium border-b-2 -mb-[1px] ${
              activeTab === 'transcript' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent'
            }`}
            onClick={() => setActiveTab('transcript')}
          >
            Transcript
          </button>
        </div>

        {activeTab === 'notes' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter pb-xl">
            <div className="lg:col-span-8 space-y-md">
              <div className="bg-white border border-outline-variant/50 rounded-xl p-md md:p-lg">
                <h2 className="text-xl font-semibold mb-md flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">lightbulb</span>
                  Key Concepts
                </h2>
                <ul className="space-y-sm">
                  {MOCK_NOTES.keyConcepts.map((c) => (
                    <li key={c.term} className="flex items-start gap-sm">
                      <span className="material-symbols-outlined text-primary/70 text-[18px] mt-1">check_circle</span>
                      <span>
                        <strong>{c.term}:</strong> {c.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-outline-variant/30 rounded-xl p-md md:p-lg">
                <h2 className="text-xl font-semibold mb-md flex items-center gap-sm border-b border-outline-variant/20 pb-sm">
                  <span className="material-symbols-outlined text-tertiary">menu_book</span>
                  Definitions
                </h2>
                <div className="space-y-md">
                  {MOCK_NOTES.definitions.map((d) => (
                    <div key={d.term} className="bg-gray-50 p-sm rounded-lg border-l-4 border-primary">
                      <p className="font-bold">{d.term}</p>
                      <p className="text-on-surface-variant mt-xs">{d.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-md">
              <div className="bg-secondary-container/20 border border-secondary-container rounded-xl p-md">
                <h3 className="text-sm font-bold mb-sm flex items-center gap-xs uppercase">
                  <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                  AI Summary
                </h3>
                <p className="text-on-surface-variant">{MOCK_NOTES.summary}</p>
              </div>

              <div className="bg-white border border-outline-variant/30 rounded-xl p-md">
                <h3 className="text-sm font-bold mb-sm flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[18px] text-red-600">assignment_late</span>
                  Action Items
                </h3>
                <ul className="space-y-sm">
                  {MOCK_NOTES.actionItems.map((item) => (
                    <li key={item} className="flex items-center gap-sm">
                      <input type="checkbox" className="rounded w-4 h-4" />
                      <span className="text-on-surface-variant">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-outline-variant/30 rounded-xl p-md md:p-lg whitespace-pre-wrap text-on-surface-variant">
            {MOCK_TRANSCRIPT}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default Notes;