import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteShell } from "@/components/layout/site-shell";
import { ContactPage } from "@/pages/Contact";
import { HomePage } from "@/pages/Home";
import { ProjectsPage } from "@/pages/Projects";
import { ResumePage } from "@/pages/Resume";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
