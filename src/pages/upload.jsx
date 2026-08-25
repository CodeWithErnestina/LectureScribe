import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout';

function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <AppLayout>
      <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full py-lg px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-lg">
          <h1 className="text-4xl font-bold text-on-surface mb-2 tracking-tight">Upload Your Lecture</h1>
          <p className="text-lg text-on-surface-variant">
            Let AI organize your notes. Drag and drop your audio file below to begin processing.
          </p>
        </div>

        <div
          className={`border-2 border-dashed rounded-xl p-xl flex flex-col items-center justify-center cursor-pointer min-h-[400px] transition-colors duration-300 ${
            dragActive ? 'border-primary bg-blue-50' : 'border-primary/30 bg-gray-50 hover:bg-blue-50'
          }`}
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          <div className="bg-secondary-container text-primary rounded-full w-20 h-20 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-4xl">upload_file</span>
          </div>
          <h3 className="text-xl font-semibold text-on-surface mb-2">
            {selectedFile ? `Selected: ${selectedFile.name}` : 'Click to upload or drag & drop'}
          </h3>
          <p className="text-on-surface-variant mb-8">Supports MP3, WAV, M4A (Max 10 minutes for free tier)</p>
          <button
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold shadow-sm hover:opacity-90 transition-all"
            onClick={(e) => {
              e.stopPropagation();
              if (selectedFile) navigate('/processing');
            }}
          >
            {selectedFile ? 'Upload' : 'Choose File'}
          </button>
          <input
            ref={fileInputRef}
            accept=".mp3,.wav,.m4a"
            className="hidden"
            type="file"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      </div>
    </AppLayout>
  );
}

export default Upload;