import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './processing.css';

const STAGES = ['Uploading', 'Transcribing', 'Generating Notes', 'Done'];

function Processing() {
  const [currentStage, setCurrentStage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentStage >= STAGES.length - 1) {
      // Reached "Done" — move to notes screen after a short pause
      const timeout = setTimeout(() => navigate('/notes'), 800);
      return () => clearTimeout(timeout);
    }

    // Simulate each stage taking a couple seconds — replace with real
    // status polling once the backend job pipeline exists
    const timer = setTimeout(() => {
      setCurrentStage((prev) => prev + 1);
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentStage, navigate]);

  return (
    <div className="processing-page">
      <h1>Transforming your audio...</h1>
      <p className="processing-subtitle">
        Our AI is currently processing your lecture. This typically takes just
        a few moments depending on the file length.
      </p>

      <div className="stage-tracker">
        {STAGES.map((stage, index) => (
          <div key={stage} className="stage-item">
            <div
              className={`stage-dot ${
                index < currentStage
                  ? 'stage-complete'
                  : index === currentStage
                  ? 'stage-active'
                  : 'stage-pending'
              }`}
            >
              {index < currentStage ? '✓' : index + 1}
            </div>
            <span className="stage-label">{stage}</span>
          </div>
        ))}
      </div>

      <button className="cancel-btn" onClick={() => navigate('/')}>
        Cancel Processing
      </button>
    </div>
  );
}

export default Processing;