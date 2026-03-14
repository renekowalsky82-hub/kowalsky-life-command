import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import { Layout } from "./components/layout/Layout";
import { Toaster } from "./components/ui/sonner";

// Pages
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import LifeAreas from "./pages/LifeAreas";
import Ideas from "./pages/Ideas";
import WeeklyReview from "./pages/WeeklyReview";
import NotNow from "./pages/NotNow";

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/life-areas" element={<LifeAreas />} />
            <Route path="/ideas" element={<Ideas />} />
            <Route path="/weekly-review" element={<WeeklyReview />} />
            <Route path="/not-now" element={<NotNow />} />
          </Routes>
        </Layout>
        <Toaster position="bottom-right" />
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;
