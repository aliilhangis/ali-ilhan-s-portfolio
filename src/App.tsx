import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import MegaMenu from "@/components/MegaMenu";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import N8nDanismanligi from "./pages/N8nDanismanligi";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import BlogPostTrendyol from "./pages/BlogPostTrendyol";
import BlogPostDanisman from "./pages/BlogPostDanisman";
import BlogPostSelfHosted from "./pages/BlogPostSelfHosted";
import AutomationAiChatbot from "./pages/AutomationAiChatbot";
import AutomationSocialMediaScraper from "./pages/AutomationSocialMediaScraper";
import AutomationWebsiteChecker from "./pages/AutomationWebsiteChecker";
import AutomationLeadEnrichment from "./pages/AutomationLeadEnrichment";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <MegaMenu />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/n8n-danismanligi" element={<N8nDanismanligi />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/n8n-vs-make-maliyet-karsilastirma" element={<BlogPost />} />
            <Route path="/blog/trendyol-n8n-otomasyon" element={<BlogPostTrendyol />} />
            <Route path="/blog/n8n-otomasyon-danismani-ne-yapar" element={<BlogPostDanisman />} />
            <Route path="/blog/n8n-self-hosted-kurulum-rehberi" element={<BlogPostSelfHosted />} />
            <Route path="/automations/ai-chatbot" element={<AutomationAiChatbot />} />
            <Route path="/automations/social-media-scraper" element={<AutomationSocialMediaScraper />} />
            <Route path="/automations/website-checker" element={<AutomationWebsiteChecker />} />
            <Route path="/automations/lead-enrichment" element={<AutomationLeadEnrichment />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
