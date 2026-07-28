import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import GithubHome from "./Github/GithubHome";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/github" replace />} />
        <Route path="/github" element={<GithubHome />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;