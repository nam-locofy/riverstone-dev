import { useEffect } from "react";
import {
  Routes,
  Route,
  useNavigationType,
  useLocation,
} from "react-router-dom";
import EmplAIDashboard from "./pages/EmplAIDashboard";
import EmplAIJobPositionManagement from "./pages/EmplAIJobPositionManagement";
import EmplAICandidatesManagement from "./pages/EmplAICandidatesManagement";
import EmplAIApplicantTrackingSystem from "./pages/EmplAIApplicantTrackingSystem";
import EmplAITalentPools from "./pages/EmplAITalentPools";

function App() {
  const action = useNavigationType();
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    if (action !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [action, pathname]);

  useEffect(() => {
    let title = "";
    let metaDescription = "";

    switch (pathname) {
      case "/":
        title = "";
        metaDescription = "";
        break;
      case "/emplai-job-position-management":
        title = "";
        metaDescription = "";
        break;
      case "/emplai-candidates-management":
        title = "";
        metaDescription = "";
        break;
      case "/emplai-applicant-tracking-system":
        title = "";
        metaDescription = "";
        break;
      case "/emplai-talent-pools":
        title = "";
        metaDescription = "";
        break;
    }

    if (title) {
      document.title = title;
    }

    if (metaDescription) {
      const metaDescriptionTag: HTMLMetaElement | null = document.querySelector(
        'head > meta[name="description"]',
      );
      if (metaDescriptionTag) {
        metaDescriptionTag.content = metaDescription;
      }
    }
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<EmplAIDashboard />} />
      <Route
        path="/emplai-job-position-management"
        element={<EmplAIJobPositionManagement />}
      />
      <Route
        path="/emplai-candidates-management"
        element={<EmplAICandidatesManagement />}
      />
      <Route
        path="/emplai-applicant-tracking-system"
        element={<EmplAIApplicantTrackingSystem />}
      />
      <Route path="/emplai-talent-pools" element={<EmplAITalentPools />} />
    </Routes>
  );
}
export default App;
