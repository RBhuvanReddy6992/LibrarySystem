import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Counter from './Components/Counter'; // correct path

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Counter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
