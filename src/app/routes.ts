import { createBrowserRouter } from "react-router";
import SplashScreen from "./pages/SplashScreen";
import LoginScreen from "./pages/LoginScreen";
import HomeDashboard from "./pages/HomeDashboard";
import SOSActivatedScreen from "./pages/SOSActivatedScreen";
import SafeRouteScreen from "./pages/SafeRouteScreen";
import AIRiskAnalysisScreen from "./pages/AIRiskAnalysisScreen";
import GuardianModeScreen from "./pages/GuardianModeScreen";
import ReportUnsafeAreaScreen from "./pages/ReportUnsafeAreaScreen";
import NearbySafePlacesScreen from "./pages/NearbySafePlacesScreen";
import ProfileScreen from "./pages/ProfileScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/home",
    Component: HomeDashboard,
  },
  {
    path: "/sos-activated",
    Component: SOSActivatedScreen,
  },
  {
    path: "/safe-route",
    Component: SafeRouteScreen,
  },
  {
    path: "/ai-risk-analysis",
    Component: AIRiskAnalysisScreen,
  },
  {
    path: "/guardian-mode",
    Component: GuardianModeScreen,
  },
  {
    path: "/report-unsafe-area",
    Component: ReportUnsafeAreaScreen,
  },
  {
    path: "/nearby-safe-places",
    Component: NearbySafePlacesScreen,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
  },
]);
