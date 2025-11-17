import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'
import { Menu, X, ChevronDown, LogOut, User } from 'lucide-react'
import {  Logo3, Logo4 } from '../../asset'
import { useAuth } from '../../contexts/AuthContext'

function Navigation() {
    const navigate = useNavigate()
    const { athlete, isAuthenticated, logout } = useAuth()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [eventsDropdownOpen, setEventsDropdownOpen] = useState(false)
    const [infoDropdownOpen, setInfoDropdownOpen] = useState(false)
    const [userMenuOpen, setUserMenuOpen] = useState(false)
    
    // Properly type the refs as HTMLDivElement
    const eventsDropdownRef = useRef<HTMLDivElement>(null)
    const infoDropdownRef = useRef<HTMLDivElement>(null)
    const userMenuRef = useRef<HTMLDivElement>(null)

    // Mobile navigation items
    const mobileNavItems = [
        { label: "Home", href: "/" },
        { label: "Leaderboards", href: "/leaderboards" },
        { label: "Contact", href: "/contact-us" },
        { label: "Events", href: "/upcoming-events" },
        { label: "Results", href: "/athlete/results" },
        { label: "About", href: "/about" },
        { label: "Rules & Regulations", href: "/rules-regulations" },
        { label: "Sponsors", href: "/sponsors" },
        { label: "Maps", href: "/maps" },
        { label: "Club Testimonials", href: "/club-testimonials" },
        { label: "Brand Testimonials", href: "/brand-testimonials" },
    ]

    // Direct link items (no dropdown)
    const directLinks = [
        { label: "Home", href: "/" },
        { label: "Leaderboards", href: "/leaderboards" },
        { label: "Contact", href: "/contact-us" },
    ]

    // Dropdown menu items
    const eventsMenuItems = [
        { label: "Upcoming Events", href: "/upcoming-events" },
        { label: "Race Format", href: "/race-format" },
        { label: "League Format", href: "/league-format" },
    ]

    const infoMenuItems = [
        { label: "About", href: "/about" },
        { label: "Rules & Regulations", href: "/rules-regulations" },
        { label: "Sponsors", href: "/sponsors" },
        { label: "Maps", href: "/maps" },
        { label: "Club Testimonials", href: "/club-testimonials" },
        { label: "Brand Testimonials", href: "/brand-testimonials" },
    ]

    const handleMobileNavClick = (href: string) => {
        setIsMobileMenuOpen(false)
        // Smooth scroll to top when navigating
        window.scrollTo({ top: 0, behavior: 'smooth' })
        navigate(href)
    }

    const handleNavClick = (href: string) => {
        // Smooth scroll to top when navigating
        window.scrollTo({ top: 0, behavior: 'smooth' })
        navigate(href)
    }

    const handleLogout = () => {
        logout()
        navigate('/')
        setIsMobileMenuOpen(false)
    }

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            // Type guard to ensure event.target is a Node
            const target = event.target as Node
            
            if (eventsDropdownRef.current && !eventsDropdownRef.current.contains(target)) {
                setEventsDropdownOpen(false)
            }
            if (infoDropdownRef.current && !infoDropdownRef.current.contains(target)) {
                setInfoDropdownOpen(false)
            }
            if (userMenuRef.current && !userMenuRef.current.contains(target)) {
                setUserMenuOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <header className="w-full h-[80px] bg-black border-b border-orange-400 sticky top-0 z-50">
                <div className="container mx-auto h-full px-6 flex items-center justify-between">
                    {/* Premium Logo */}
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('/')}>
                        <img
                            src={Logo4}
                            alt="Clublympics Logo"
                            className="h-16 w-auto"
                        />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-xl hover:bg-gray-900 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-white" />
                        ) : (
                            <Menu className="w-6 h-6 text-white" />
                        )}
                    </button>

                    {/* Custom Navigation Menu */}
                    <nav className="hidden md:flex items-center gap-2">
                        {/* Direct Links */}
                        {directLinks.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => handleNavClick(item.href)}
                                className="font-medium text-white text-sm tracking-wide px-5 py-2 rounded-full hover:text-orange-400 transition-colors"
                            >
                                {item.label}
                            </button>
                        ))}

                        {/* Events Dropdown */}
                        <div className="relative" ref={eventsDropdownRef}>
                            <button
                                onClick={() => {
                                    setEventsDropdownOpen(!eventsDropdownOpen)
                                    setInfoDropdownOpen(false)
                                }}
                                className={cn(
                                    "font-medium text-white text-sm tracking-wide px-5 py-2 rounded-full",
                                    "hover:text-orange-400 transition-colors flex items-center gap-1",
                                    eventsDropdownOpen ? "text-orange-400" : ""
                                )}
                            >
                                Events
                                <ChevronDown className={cn(
                                    "w-4 h-4 transition-transform",
                                    eventsDropdownOpen ? "rotate-180" : ""
                                )} />
                            </button>
                            
                            {eventsDropdownOpen && (
                                <div className="absolute top-full left-0 mt-2 w-[240px] bg-black border border-orange-400 rounded-2xl shadow-xl overflow-hidden">
                                    {eventsMenuItems.map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setEventsDropdownOpen(false)
                                                handleNavClick(item.href)
                                            }}
                                            className={cn(
                                                "block w-full text-left px-4 py-3 text-sm font-medium text-white",
                                                "hover:text-orange-400 transition-colors",
                                                index === 0 ? "" : "border-t border-gray-800"
                                            )}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Info Dropdown */}
                        <div className="relative" ref={infoDropdownRef}>
                            <button
                                onClick={() => {
                                    setInfoDropdownOpen(!infoDropdownOpen)
                                    setEventsDropdownOpen(false)
                                }}
                                className={cn(
                                    "font-medium text-white text-sm tracking-wide px-5 py-2 rounded-full",
                                    "hover:text-orange-400 transition-colors flex items-center gap-1",
                                    infoDropdownOpen ? "text-orange-400" : ""
                                )}
                            >
                                Info
                                <ChevronDown className={cn(
                                    "w-4 h-4 transition-transform",
                                    infoDropdownOpen ? "rotate-180" : ""
                                )} />
                            </button>
                            
                            {infoDropdownOpen && (
                                <div className="absolute top-full left-0 mt-2 w-[240px] bg-black border border-orange-400 rounded-2xl shadow-xl overflow-hidden">
                                    {infoMenuItems.map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setInfoDropdownOpen(false)
                                                handleNavClick(item.href)
                                            }}
                                            className={cn(
                                                "block w-full text-left px-4 py-3 text-sm font-medium text-white",
                                                "hover:text-orange-400 transition-colors",
                                                index === 0 ? "" : "border-t border-gray-800"
                                            )}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Premium CTA Buttons / User Menu - Desktop Only */}
                    <div className="hidden md:flex gap-3 items-center">
                        {isAuthenticated && athlete ? (
                            <div className="relative" ref={userMenuRef}>
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-3 px-4 py-2 rounded-full border border-orange-400 hover:bg-orange-400/10 transition-all duration-300"
                                >
                                    <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-black font-bold text-sm">
                                        {athlete.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="text-white font-medium text-sm tracking-wide">{athlete.name}</span>
                                    <ChevronDown className={cn(
                                        "w-4 h-4 text-white transition-transform",
                                        userMenuOpen ? "rotate-180" : ""
                                    )} />
                                </button>
                                
                                {userMenuOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-56 bg-black border border-orange-400 rounded-2xl shadow-xl overflow-hidden z-50">
                                        <div className="p-4 border-b border-gray-800">
                                            <p className="text-white font-medium text-sm">{athlete.name}</p>
                                            <p className="text-gray-400 text-xs mt-1">{athlete.email}</p>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setUserMenuOpen(false)
                                                handleNavClick('/athlete/dashboard')
                                            }}
                                            className="w-full text-left px-4 py-3 text-sm font-medium text-white hover:text-orange-400 transition-colors flex items-center gap-2"
                                        >
                                            <User className="w-4 h-4" />
                                            Dashboard
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-3 text-sm font-medium text-red-400 hover:text-red-300 transition-colors flex items-center gap-2 border-t border-gray-800"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Button
                                    variant="outline"
                                    onClick={() => handleNavClick('/auth/login')}
                                    className="h-11 px-6 rounded-full border border-orange-400 text-orange-400 bg-black font-medium text-sm tracking-wide hover:bg-orange-400 hover:text-black transition-all duration-300"
                                >
                                    Login
                                </Button>
                                <Button 
                                    onClick={() => handleNavClick('/auth/signup')}
                                    className="h-11 px-6 rounded-full bg-orange-400 text-black font-medium text-sm tracking-wide hover:bg-orange-300 transition-colors duration-300"
                                >
                                    Register
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Mobile Sidebar Drawer */}
            {isMobileMenuOpen && (
                <>
                    {/* Overlay */}
                    <div
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    
                    {/* Premium Sidebar */}
                    <div className="fixed top-0 right-0 h-full w-[320px] bg-black shadow-2xl z-50 md:hidden transform transition-transform duration-300 border-l border-orange-400">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-800">
                            <div className="flex items-center gap-3">
                                <div className=" rounded-xl  flex items-center justify-center">
                                    <img
                                        className="size-10"
                                        alt="Clublympics Logo"
                                        src={Logo3}
                                    />
                                </div>
                                <span className="font-bold text-white text-lg tracking-widest">CLUBLYMPICS</span>
                            </div>
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="p-2 rounded-xl hover:bg-gray-900 transition-colors"
                            >
                                <X className="w-6 h-6 text-white" />
                            </button>
                        </div>

                        {/* Premium Navigation Links */}
                        <nav className="p-6 space-y-2">
                            {mobileNavItems.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleMobileNavClick(item.href)}
                                    className="w-full text-left px-5 py-4 rounded-2xl font-medium text-white text-base tracking-wide hover:text-orange-400 transition-colors active:scale-[0.98]"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </nav>

                        {/* Premium CTA Buttons / User Info */}
                        <div className="p-6 space-y-3 border-t border-gray-800 mt-auto absolute bottom-0 left-0 right-0 bg-black">
                            {isAuthenticated && athlete ? (
                                <>
                                    <div className="p-4 bg-gray-900 rounded-2xl mb-2">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center text-black font-bold">
                                                {athlete.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-white font-medium text-sm">{athlete.name}</p>
                                                <p className="text-gray-400 text-xs">{athlete.email}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={() => {
                                            setIsMobileMenuOpen(false)
                                            handleNavClick('/athlete/dashboard')
                                        }}
                                        className="w-full h-12 rounded-full border border-orange-400 text-orange-400 bg-black font-medium text-base tracking-wide hover:bg-orange-400 hover:text-black transition-all duration-300"
                                    >
                                        Dashboard
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            setIsMobileMenuOpen(false)
                                            handleLogout()
                                        }}
                                        className="w-full h-12 rounded-full bg-red-500/20 border border-red-500 text-red-400 font-medium text-base tracking-wide hover:bg-red-500/30 transition-colors duration-300"
                                    >
                                        <LogOut className="w-4 h-4 mr-2" />
                                        Logout
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            setIsMobileMenuOpen(false)
                                            handleNavClick('/auth/login')
                                        }}
                                        className="w-full h-12 rounded-full border border-orange-400 text-orange-400 bg-black font-medium text-base tracking-wide hover:bg-orange-400 hover:text-black transition-all duration-300"
                                    >
                                        Login
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            setIsMobileMenuOpen(false)
                                            handleNavClick('/auth/signup')
                                        }}
                                        className="w-full h-12 rounded-full bg-orange-400 text-black font-medium text-base tracking-wide hover:bg-orange-300 transition-colors duration-300"
                                    >
                                        Register
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </>
            )}
        </>
    )
}

export default Navigation