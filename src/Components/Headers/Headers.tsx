import React, { useState, useEffect, useRef } from 'react';
import { MagnifyingGlassIcon, XMarkIcon, Bars3Icon, UserIcon as UserIconOutline } from '@heroicons/react/24/outline';
import { UserCircleIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface HeadersProps {
    username: string;
    setUsername: (username: string) => void;
    onSearch: (e: React.FormEvent) => void;
    onFocusChange?: (focused: boolean) => void;
}

const menuVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: {
            type: 'spring' as const,
            stiffness: 300,
            damping: 25
        }
    },
    exit: { opacity: 0, y: -10 }
};

const Header: React.FC<HeadersProps> = ({ username, setUsername, onSearch, onFocusChange }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Focus search input when search is clicked on mobile
    const handleMobileSearchClick = () => {
        setMobileMenuOpen(false);
        setSearchFocused(true);
        setTimeout(() => {
            searchInputRef.current?.focus();
        }, 100);
    };

    const handleSearchFocus = () => {
        setSearchFocused(true);
        onFocusChange?.(true);
    };

    const handleSearchBlur = () => {
        setSearchFocused(false);
        onFocusChange?.(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(e);
    };

    return (
        <header className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                                InstaView
                            </span>
                        </div>
                    </div>

                    {/* Search Bar - Desktop */}
                    <div className="hidden md:flex flex-1 items-center justify-center px-8">
                        <div className="w-full max-w-xl">
                            <form onSubmit={handleSubmit} className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                                </div>
                                <input
                                    ref={searchInputRef}
                                    id="search"
                                    name="search"
                                    className={`block w-full pl-10 pr-3 py-2 border ${searchFocused ? 'border-purple-400' : 'border-white/30'} rounded-full bg-white/10 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent sm:text-sm transition-colors duration-200`}
                                    placeholder="Search profiles..."
                                    type="search"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onFocus={handleSearchFocus}
                                    onBlur={handleSearchBlur}
                                />
                                {username && (
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        onClick={() => {
                                            setUsername('');
                                            searchInputRef.current?.focus();
                                        }}
                                    >
                                        <XMarkIcon className="h-5 w-5 text-gray-400 hover:text-gray-300" aria-hidden="true" />
                                    </button>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* Right side navigation */}
                    <div className="flex items-center">
                        {/* Mobile menu button */}
                        <div className="md:hidden mr-2">
                            <button
                                type="button"
                                className="bg-white/10 backdrop-blur-sm p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                <span className="sr-only">Open menu</span>
                                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Search button - Mobile */}
                        <div className="md:hidden mr-2">
                            <button
                                type="button"
                                className="bg-white/10 backdrop-blur-sm p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                onClick={handleMobileSearchClick}
                            >
                                <span className="sr-only">Search</span>
                                <MagnifyingGlassIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Profile dropdown */}
                        <div className="ml-4 relative flex-shrink-0" ref={dropdownRef}>
                            <div>
                                <button
                                    type="button"
                                    className="bg-white/10 backdrop-blur-sm rounded-full flex text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                    id="user-menu"
                                    aria-expanded="false"
                                    aria-haspopup="true"
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                >
                                    <span className="sr-only">Open user menu</span>
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white">
                                        <UserCircleIcon className="h-6 w-6" />
                                    </div>
                                </button>
                            </div>

                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <motion.div
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        variants={menuVariants}
                                        className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-2xl bg-white/10 backdrop-blur-lg border border-white/20 focus:outline-none"
                                        role="menu"
                                        aria-orientation="vertical"
                                        aria-labelledby="user-menu"
                                    >
                                        <div className="py-1" role="none">
                                            <a
                                                href="#"
                                                className="flex items-center px-4 py-2 text-sm text-white hover:bg-white/10"
                                                role="menuitem"
                                            >
                                                <UserIconOutline className="mr-3 h-5 w-5 text-gray-300" />
                                                Your Profile
                                            </a>
                                            <a
                                                href="#"
                                                className="flex items-center px-4 py-2 text-sm text-white hover:bg-white/10"
                                                role="menuitem"
                                            >
                                                <svg className="mr-3 h-5 w-5 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                Settings
                                            </a>
                                            <a
                                                href="#"
                                                className="flex items-center px-4 py-2 text-sm text-red-400 hover:bg-white/10"
                                                role="menuitem"
                                            >
                                                <ArrowRightOnRectangleIcon className="mr-3 h-5 w-5 text-red-400" />
                                                Sign out
                                            </a>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile search bar */}
            <AnimatePresence>
                {searchFocused && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden px-4 pb-4"
                    >
                        <form onSubmit={handleSubmit} className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                            </div>
                            <input
                                ref={searchInputRef}
                                id="mobile-search"
                                name="mobile-search"
                                className="block w-full pl-10 pr-3 py-2 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent sm:text-sm"
                                placeholder="Search profiles..."
                                type="search"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                onFocus={handleSearchFocus}
                                onBlur={handleSearchBlur}
                                autoFocus
                            />
                            {username && (
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    onClick={() => {
                                        setUsername('');
                                        searchInputRef.current?.focus();
                                    }}
                                >
                                    <XMarkIcon className="h-5 w-5 text-gray-400 hover:text-gray-300" aria-hidden="true" />
                                </button>
                            )}
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
