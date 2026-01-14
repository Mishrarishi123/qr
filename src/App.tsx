import { Routes, Route, Navigate } from "react-router-dom";
import Menu from "./components/Menu"

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/menu" />} />
      <Route path="/menu" element={<Menu />} />
    </Routes>
  );
};

export default App;
