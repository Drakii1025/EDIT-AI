import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Wizard from "./pages/Wizard";
import Processing from "./pages/Processing";
import Editor from "./pages/Editor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wizard" element={<Wizard />} />
        <Route path="/processing" element={<Processing />} />
        <Route path="/editor" element={<Editor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;