import { lazy, Suspense } from "react";
import { flushSync } from "react-dom";
import { Switch, Route, Router, type AroundNavHandler } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AccessibilityProvider } from "./contexts/AccessibilityContext";
import Layout from "./components/Layout";
import AccessibilityPanel from "./components/AccessibilityPanel";
import Home from "./pages/Home";

// Home ships first; every other page downloads when you open it.
const EmergencyProtocols = lazy(() => import("./pages/EmergencyProtocols"));
const ProtocolDetail = lazy(() => import("./pages/ProtocolDetail"));
const TreatmentGuidelines = lazy(() => import("./pages/TreatmentGuidelines"));
const Medications = lazy(() => import("./pages/Medications"));
const SymptomChecker = lazy(() => import("./pages/SymptomChecker"));
const Hospitals = lazy(() => import("./pages/Hospitals"));
const EmergencyContacts = lazy(() => import("./pages/EmergencyContacts"));
const FireSafetyEquipment = lazy(() => import("./pages/FireSafetyEquipment"));
const NotFound = lazy(() => import("./pages/not-found"));

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const aroundNav: AroundNavHandler = (navigate, to, opts) => {
  if (!opts?.transition || !document.startViewTransition || reduced()) return navigate(to, opts);
  document.startViewTransition(() => flushSync(() => navigate(to, opts)));
};

function Loading() {
  return <div className="container mx-auto px-5 py-24"><div className="h-10 w-2/3 max-w-xl rounded-xl bg-muted animate-pulse" /></div>;
}

export default function App() {
  return (
    <LanguageProvider>
      <AccessibilityProvider>
        <TooltipProvider>
          <Toaster />
          <Router aroundNav={aroundNav}>
            <Layout>
              <Suspense fallback={<Loading />}>
                <Switch>
                  <Route path="/" component={Home} />
                  <Route path="/emergency" component={EmergencyProtocols} />
                  <Route path="/emergency/:id" component={ProtocolDetail} />
                  <Route path="/treatment" component={TreatmentGuidelines} />
                  <Route path="/medications" component={Medications} />
                  <Route path="/symptoms" component={SymptomChecker} />
                  <Route path="/hospitals" component={Hospitals} />
                  <Route path="/contacts" component={EmergencyContacts} />
                  <Route path="/fire-safety" component={FireSafetyEquipment} />
                  <Route component={NotFound} />
                </Switch>
              </Suspense>
            </Layout>
          </Router>
          <AccessibilityPanel />
        </TooltipProvider>
      </AccessibilityProvider>
    </LanguageProvider>
  );
}
