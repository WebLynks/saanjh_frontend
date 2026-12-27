import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/HomePage.tsx";
import Event from "./pages/EventPage.tsx";
import Blog from "./pages/BlogPage.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import AboutUsPage from "./pages/AboutUsPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import IndividualTherapyPage from "./pages/IndividualTherapyPage.tsx";
import WorkplaceWellbeingPage from "./pages/WorkplaceWellbeingPage.tsx";
import IndividualBlogPage from "./pages/IndividualBlogPage.tsx";
import CollectivesPage from "./pages/CollectivesPage";
import Resources from "./pages/Resources";
import OurCollectivesPage from "./pages/OurCollectivesPages.tsx";
import MentorshipPage from "./pages/MentorshipPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";

// Addresses used to look like /#/blogs. Old links and bookmarks keep working.
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", window.location.hash.slice(1));
}

// When adding a page here, also add it to Nginx (saanjhwellness) and to
// saanjh_wellness_backend/sitemap.py in saanjh_backend.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop>
        <Routes>
          <Route path="/" element={<App />}>
            <Route path="" element={<Home />} />
            <Route path="events" element={<Event />} />
            <Route path="blogs" element={<Blog />} />
            <Route path="blogs/:slug" element={<IndividualBlogPage />} />
            <Route path="about-us" element={<AboutUsPage />} />
            <Route path="our-collectives" element={<OurCollectivesPage />} />
            <Route path="mentorship" element={<MentorshipPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="resources" element={<Resources />} />
            <Route path="services/collectives" element={<CollectivesPage />} />
            <Route
              path="services/collectives/:slug"
              element={<IndividualTherapyPage />}
            />
            <Route
              path="services/workplace-wellbeing"
              element={<WorkplaceWellbeingPage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ScrollToTop>
    </BrowserRouter>
  </StrictMode>,
);
