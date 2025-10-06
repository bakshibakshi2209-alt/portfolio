import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Portfolio from './components/Portfolio';
import routes from "tempo-routes";

function App() {
  return (
    <div className="App">
      <Portfolio />
    </div>
  );
}

export default App;