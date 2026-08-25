import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background antialiased min-h-screen">
      <header className="bg-surface border-b border-outline-variant flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 w-full">
        <h1 className="text-2xl font-bold text-primary">LectureScribe</h1>
        <div className="flex items-center space-x-sm">
          <button
            className="text-on-surface-variant font-medium px-md py-sm hover:text-primary transition-colors"
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
          <button
            className="bg-primary text-on-primary font-medium px-lg py-sm rounded-lg hover:opacity-90 transition-all"
            onClick={() => navigate('/signup')}
          >
            Get Started
          </button>
        </div>
      </header>

      <main className="p-margin-mobile md:p-margin-desktop max-w-6xl mx-auto">
        <section className="flex flex-col lg:flex-row items-center justify-between gap-xl mb-xl pt-lg">
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-secondary-container text-primary text-sm font-semibold px-sm py-xs rounded-full mb-md">
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              <span>AI-Powered Transcription</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-md leading-tight">
              Turn your lectures into structured notes instantly.
            </h2>
            <p className="text-lg text-on-surface-variant mb-lg max-w-xl">
              Upload your audio and our AI will organize key concepts, definitions,
              and action items into a clean, searchable format.
            </p>
            <div className="flex items-center space-x-md">
              <button
                className="bg-primary text-on-primary font-medium px-lg py-sm rounded-lg hover:opacity-90 transition-all shadow-md"
                onClick={() => navigate('/upload')}
              >
                Get Started
              </button>
              <button className="border border-outline-variant text-on-background font-medium px-lg py-sm rounded-lg hover:bg-gray-50 transition-all">
                View Sample
              </button>
            </div>
          </div>
        </section>

        <section className="mt-xl pt-lg border-t border-gray-200">
          <h3 className="text-3xl font-semibold mb-lg text-center">How it works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-surface rounded-2xl p-md border border-gray-200 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-md mx-auto">
                <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
              </div>
              <h4 className="text-xl font-semibold mb-sm">1. Upload Audio</h4>
              <p className="text-on-surface-variant">
                Drop in your lecture recordings for quick, accurate processing.
              </p>
            </div>
            <div className="bg-surface rounded-2xl p-md border border-gray-200 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-md mx-auto">
                <span className="material-symbols-outlined text-[32px]">auto_awesome</span>
              </div>
              <h4 className="text-xl font-semibold mb-sm">2. AI Transcription</h4>
              <p className="text-on-surface-variant">
                Our model transcribes and structures the content into readable sections.
              </p>
            </div>
            <div className="bg-surface rounded-2xl p-md border border-gray-200 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-md mx-auto">
                <span className="material-symbols-outlined text-[32px]">edit_note</span>
              </div>
              <h4 className="text-xl font-semibold mb-sm">3. Review & Learn</h4>
              <p className="text-on-surface-variant">
                Access structured notes and full transcripts, ready for study.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;