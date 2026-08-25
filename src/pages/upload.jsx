import './upload.css';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const ACCEPTED_TYPES = ['audio/mpeg', 'audio/wav', 'audio/x-m4a', 'audio/mp4'];
  const MAX_SIZE_MB = 20;

  const validateFile = (file) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Please upload an MP3, WAV, or M4A file.';
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return 'File is too large — please keep it under the demo limit.';
    }
    return '';
  };

  const handleFile = (file) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setSelectedFile(null);
      return;
    }
    setError('');
    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
  console.log('Uploading:', selectedFile);
  navigate('/processing');
};
  return (
    <div className="upload-page">
      <h1>Upload Your Lecture</h1>
      <p className="subtitle">Let AI organize your notes. Drag and drop your audio file below to begin processing.</p>

      <div
        className={`dropzone ${dragActive ? 'dropzone-active' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".mp3,.wav,.m4a"
          onChange={handleChange}
          style={{ display: 'none' }}
        />
        <p className="dropzone-text">
          {selectedFile ? selectedFile.name : 'Click to upload or drag & drop'}
        </p>
        <p className="dropzone-hint">Supports MP3, WAV, M4A (Max 10 minutes for demo)</p>
      </div>

      {error && <p className="error-text">{error}</p>}

      <button
        className="choose-file-btn"
        onClick={handleUploadClick}
        disabled={!selectedFile}
      >
        {selectedFile ? 'Upload' : 'Choose File'}
      </button>
    </div>
  );
}

export default Upload;