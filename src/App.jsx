import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Upload from './pages/upload';
import Processing from './pages/processing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/processing" element={<Processing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;