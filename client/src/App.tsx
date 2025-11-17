import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./page/Home";
import ContactUs from "./page/ContactUs";
import { About } from "./page/About";
import RaceFormat from "./page/RaceFormat";
import UpcomingEvents from "./page/UpcomingEvents";
import LeagueFormat from "./page/LeagueFormat";
import RulesRegulations from "./page/RulesRegulations";
import Leaderboards from "./page/Leaderboards";
import Sponsors from "./page/Sponsors";
import PrivacyTerms from "./page/PrivacyTerms";
import Maps from "./page/Maps";
import ClubTestimonials from "./page/ClubTestimonials";
import BrandTestimonials from "./page/BrandTestimonials";

// Admin Pages
import AdminLogin from "./page/admin/AdminLogin";
import AdminDashboard from "./page/admin/AdminDashboard";
import ManageEvents from "./page/admin/ManageEvents";
import ImportResults from "./page/admin/ImportResults";
import PublishLeaderboards from "./page/admin/PublishLeaderboards";
import TerritoryManagement from "./page/admin/TerritoryManagement";
import ManageSponsors from "./page/admin/ManageSponsors";
import WinnerBanner from "./page/admin/WinnerBanner";
import ManageUsers from "./page/admin/ManageUsers";
import ManageWhatsApp from "./page/admin/ManageWhatsapp";

// Auth Pages
import Login from "./page/auth/Login";
import Signup from "./page/auth/Signup";

// Athlete Pages
import AthleteDashboard from "./page/athlete/AthleteDashboard";
import Profile from "./page/athlete/Profile";
import MyEvents from "./page/athlete/MyEvents";
import Results from "./page/athlete/Results";
import Certificates from "./page/athlete/Certificates";
import MyClub from "./page/athlete/MyClub";

// Context Providers
import { AuthProvider } from "./contexts/AuthContext";
import { SocketProvider } from "./contexts/SocketContext";
import { RaceProvider } from "./contexts/RaceContext";
import { LeaderboardProvider } from "./contexts/LeaderboardContext";
import { NotificationProvider } from "./contexts/NotificationContext";


export default function App() {
    return (
        <AuthProvider>
            <SocketProvider>
                <RaceProvider>
                    <LeaderboardProvider>
                        <NotificationProvider>
                            <BrowserRouter>
                                <Routes >
                                    <Route path="/" element={<Home />} />
                                   
                                    <Route path="/about" element={<About />} />
                                    <Route path="/contact-us" element={<ContactUs />} />
                                    <Route path="/upcoming-events" element={<UpcomingEvents/>} />
                                    <Route path="/race-format" element={<RaceFormat />} />
                                    <Route path="/league-format" element={<LeagueFormat />} />
                                    <Route path="/rules-regulations" element={<RulesRegulations />} />
                                    <Route path="/leaderboards" element={<Leaderboards />} />
                                    <Route path="/sponsors" element={<Sponsors />} />
                                    <Route path="/privacy-policy" element={<PrivacyTerms />} />
                                    <Route path="/terms-conditions" element={<PrivacyTerms />} />
                                    <Route path="/maps" element={<Maps />} />
                                    <Route path="/club-testimonials" element={<ClubTestimonials />} />
                                    <Route path="/brand-testimonials" element={<BrandTestimonials />} />
                                    
                                    {/* Auth Routes */}
                                    <Route path="/auth/login" element={<Login />} />
                                    <Route path="/auth/signup" element={<Signup />} />
                                    
                                    {/* Athlete Routes */}
                                    <Route path="/athlete/dashboard" element={<AthleteDashboard />} />
                                    <Route path="/athlete/profile" element={<Profile />} />
                                    <Route path="/athlete/events" element={<MyEvents />} />
                                    <Route path="/athlete/results" element={<Results />} />
                                    <Route path="/athlete/certificates" element={<Certificates />} />
                                    <Route path="/athlete/club" element={<MyClub />} />
                                    <Route path="/athlete" element={<Login />} />
                                    
                                    {/* Admin Routes */}
                                    <Route path="/admin/login" element={<AdminLogin />} />
                                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                                    <Route path="/admin/events" element={<ManageEvents />} />
                                    <Route path="/admin/results" element={<ImportResults />} />
                                    <Route path="/admin/leaderboards" element={<PublishLeaderboards />} />
                                    <Route path="/admin/territories" element={<TerritoryManagement />} />
                                    <Route path="/admin/sponsors" element={<ManageSponsors />} />
                                    <Route path="/admin/winner-banner" element={<WinnerBanner />} />
                                    <Route path="/admin/users" element={<ManageUsers />} />
                                    <Route path="/admin/manage-whatsapp" element={<ManageWhatsApp />} />
                                    <Route path="/admin" element={<AdminLogin />} />
                                </Routes>
                            </BrowserRouter>
                        </NotificationProvider>
                    </LeaderboardProvider>
                </RaceProvider>
            </SocketProvider>
        </AuthProvider>
    );
}