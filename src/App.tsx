import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ServicesPage from "./pages/Services";
import WebsitesEcommerce from "./pages/services/WebsitesEcommerce";
import HostingConsultancy from "./pages/services/HostingConsultancy";
import RagVectorDatabases from "./pages/services/RagVectorDatabases";
import CustomApiSolutions from "./pages/services/CustomApiSolutions";
import SlmFineTuning from "./pages/services/SlmFineTuning";
import TrainingDataCreation from "./pages/services/TrainingDataCreation";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/websites-ecommerce" element={<WebsitesEcommerce />} />
          <Route path="/services/hosting-consultancy" element={<HostingConsultancy />} />
          <Route path="/services/rag-vector-databases" element={<RagVectorDatabases />} />
          <Route path="/services/custom-api-solutions" element={<CustomApiSolutions />} />
          <Route path="/services/slm-fine-tuning" element={<SlmFineTuning />} />
          <Route path="/services/training-data-creation" element={<TrainingDataCreation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
