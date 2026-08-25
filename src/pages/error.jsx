import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout';

const STAGES = ['Uploading', 'Transcribing', 'Generating Notes', 'Done'];

function Processing() {
  const [currentStage, setCurrentStage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentStage >= STAGES.length - 1) {
      const t = setTimeout(() => navigate('/notes'), 800);
      return () => clearTimeout(t);
    }
    const timer = setTimeout(() => setCurrentStage((p) => p + 1), 2000);
    return () => clearTimeout(timer);
  }, [currentStage, navigate]);

  const progressPercent = (currentStage / (STAGES.length - 1)) * 100;

  return (
    <AppLayout>
      <div className="flex-1 flex items-center justify-center p-margin-mobile md:p-margin-desktop">
        <div className="w-full max-w-3xl flex flex-col items-center text-center space-y-10">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-semibold text-on-surface">Transforming your audio...</h1>
            <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
              Our AI is currently processing your lecture. This typically takes just a few moments depending on the file length.
            </p>
          </div>

          <div className="w-full max-w-2xl relative">
            <div className="absolute top-4 left-0 w-full h-[2px] bg-gray-200" />
            <div
              className="absolute top-4 left-0 h-[2px] bg-primary transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
            <div className="flex justify-between items-start relative z-10">
              {STAGES.map((stage, i) => (
                <div key={stage} className="flex flex-col items-center space-y-2 w-24">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      i < currentStage
                        ? 'bg-green-600 text-white'
                        : i === currentStage
                        ? 'bg-primary text-white animate-pulse'
                        : 'bg-gray-200 text-gray-400 border-2 border-gray-300'
                    }`}
                  >
                    {i < currentStage ? '✓' : i === currentStage ? '' : ''}
                  </div>
                  <span className={`text-xs ${i === currentStage ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
                    {stage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            className="px-6 py-2 border border-outline rounded-lg text-secondary hover:bg-gray-50 transition-colors"
            onClick={() => navigate('/upload')}
          >
            Cancel Processing
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

export default Processing;
