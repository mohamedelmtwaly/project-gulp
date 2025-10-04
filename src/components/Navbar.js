import React, { useState, useEffect } from 'react'
import fujieLogo from '../images/fujie-logo.jpg'
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cookies from "js-cookie";
import i18next from 'i18next';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const currentLanguageCode = cookies.get('i18next')
    const [language, setLanguage] = useState(currentLanguageCode);
    const isRTL = language === 'ar';

    // Scroll detection for sticky navbar
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const changeLanguage = (lng) => {
        i18next.changeLanguage(lng);
        cookies.set('i18next', lng);
        setLanguage(lng);
        window.location.reload();
    };

    // Navigation links
    const getNavigationLinks = () => {
        const links = [
            { href: '/', label: isRTL ? 'الرئيسية' : 'Home', path: '/' },
            { href: '/shop', label: isRTL ? 'المتجر' : 'Shop', path: '/shop' },
            { href: '/about', label: isRTL ? 'من نحن' : 'About', path: '/about' },
            { href: '/contact', label: isRTL ? 'اتصل بنا' : 'Contact', path: '/contact' },
            { href: '/login', label: isRTL ? 'تسجيل الدخول' : 'Login', path: '/login' }
        ];
        return links;
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-white shadow-lg border-b border-gray-200' 
                : 'bg-white/95 backdrop-blur-lg shadow-md'
        }`}>
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
                    
                    {/* Logo Section */}
                    <div className={`flex items-center gap-2 sm:gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <img 
                            className="w-10 h-7 sm:w-12 sm:h-8 object-contain rounded-lg" 
                            src={fujieLogo} 
                            alt="FUJIE Logo" 
                        />
                        <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                            <h1 className={`text-lg sm:text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-gray-900'} ${isRTL ? 'font-cairo' : ''}`}>
                                {t('App_Name')}
                            </h1>
                            <p className={`text-xs hidden sm:block ${isScrolled ? 'text-gray-600' : 'text-gray-600'} ${isRTL ? 'font-cairo' : ''}`}>
                                {isRTL ? 'حلول المصاعد المتطورة' : 'Premium Elevator Solutions'}
                            </p>
                        </div>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
                            {getNavigationLinks().map((link) => (
                                <a 
                                    key={link.path}
                                    href={link.href} 
                                    className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 group rounded-lg ${
                                        location.pathname === link.path 
                                            ? 'text-brandRed bg-brandRed/10' 
                                            : 'text-gray-700 hover:text-brandRed hover:bg-brandRed/5'
                                    } ${isRTL ? 'font-cairo' : ''}`}
                                >
                                    {link.label}
                                    <span className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-brandRed transition-all duration-300 group-hover:w-3/4 ${location.pathname === link.path ? 'w-3/4' : ''}`}></span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Section - Language, CTA, Mobile Menu */}
                    <div className={`flex items-center gap-2 sm:gap-3 md:gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        
                        {/* Language Switcher */}
                        <button
                            onClick={() => changeLanguage(language === 'en' ? 'ar' : 'en')}
                            className="px-2 py-1.5 sm:px-3 sm:py-2 text-xs font-medium rounded-lg border border-gray-300 text-gray-700 hover:border-brandRed hover:text-brandRed hover:bg-brandRed/5 transition-all duration-300"
                        >
                            {language === 'en' ? 'ع' : 'EN'}
                        </button>

                        {/* Theme Toggle - Hidden on mobile */}
                        <div className="hidden sm:block">
                            <ThemeToggle className="mx-1" />
                        </div>


                        {/* CTA Button - Responsive */}
                        <button
                            onClick={() => {
                                if (location.pathname === '/shop') {
                                    window.open('https://wa.me/966549561015', '_blank');
                                } else {
                                    window.location.href = '/shop';
                                }
                            }}
                            className={`hidden sm:inline-flex items-center px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-2.5 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md sm:shadow-lg ${
                                location.pathname === '/shop'
                                    ? 'bg-brandRed hover:bg-red-600 text-white hover:shadow-xl'
                                    : 'bg-brandRed hover:bg-red-600 text-white hover:shadow-xl'
                            } ${isRTL ? 'font-cairo' : ''}`}
                        >
                            <span className="hidden md:inline">
                                {location.pathname === '/shop'
                                    ? (isRTL ? 'احصل على عرض سعر' : 'Get Quote')
                                    : (isRTL ? 'تسوق الآن' : 'Shop Now')
                                }
                            </span>
                            <span className="md:hidden">
                                {location.pathname === '/shop'
                                    ? (isRTL ? 'عرض سعر' : 'Quote')
                                    : (isRTL ? 'تسوق' : 'Shop')
                                }
                            </span>
                        </button>


                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setShowMobileMenu(!showMobileMenu)}
                            className="md:hidden p-2 rounded-lg transition-all duration-300 text-gray-700 hover:text-brandRed hover:bg-brandRed/5"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {showMobileMenu ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 ease-in-out ${
                showMobileMenu 
                    ? 'max-h-screen opacity-100' 
                    : 'max-h-0 opacity-0 overflow-hidden'
            }`}>
                <div className="bg-white shadow-lg border-t border-gray-200">
                    <div className="px-3 sm:px-4 py-4 sm:py-6 space-y-4">
                        
                        {/* Mobile Navigation Links */}
                        <div className="space-y-3">
                            {getNavigationLinks().map((link) => (
                                <a 
                                    key={link.path}
                                    href={link.href} 
                                    className={`block px-4 py-3 text-base font-semibold rounded-lg transition-all duration-300 ${
                                        location.pathname === link.path 
                                            ? 'bg-brandRed/10 text-brandRed' 
                                            : 'text-gray-700 hover:bg-brandRed/5 hover:text-brandRed'
                                    } ${isRTL ? 'font-cairo text-right' : ''}`}
                                    onClick={() => setShowMobileMenu(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            
                        </div>

                        {/* Mobile Theme Toggle & Language */}
                        <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-medium text-gray-700">Theme:</span>
                                <ThemeToggle />
                            </div>
                            <button
                                onClick={() => changeLanguage(language === 'en' ? 'ar' : 'en')}
                                className="px-3 py-2 text-xs font-medium rounded-lg border border-gray-300 text-gray-700 hover:border-brandRed hover:text-brandRed hover:bg-brandRed/5 transition-all duration-300"
                            >
                                {language === 'en' ? 'ع' : 'EN'}
                            </button>
                        </div>

                        {/* Mobile CTA Button */}
                        <div className="pt-4">
                            <button
                                onClick={() => {
                                    if (location.pathname === '/shop') {
                                        window.open('https://wa.me/966549561015', '_blank');
                                    } else {
                                        window.location.href = '/shop';
                                    }
                                    setShowMobileMenu(false);
                                }}
                                className={`w-full px-6 py-3 text-white text-base font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg bg-brandRed hover:bg-red-600 ${isRTL ? 'font-cairo' : ''}`}
                            >
                                {location.pathname === '/shop'
                                    ? (isRTL ? 'احصل على عرض سعر' : 'Get Quote')
                                    : (isRTL ? 'تسوق الآن' : 'Shop Now')
                                }
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
