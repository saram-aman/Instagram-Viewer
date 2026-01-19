import React, { Component, FormEvent } from 'react';
import './Headers.css';

// Icons as inline SVGs
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const UserIcon = ({ size = 20, className = '' }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

const LogOutIcon = ({ size = 20, className = '' }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
);

interface HeadersProps {
    username: string;
    setUsername: (username: string) => void;
    onSearch: (e: FormEvent) => void;
}

interface HeadersState {
    mobileMenuOpen: boolean;
    isDropdownOpen: boolean;
}

class Headers extends Component<HeadersProps, HeadersState> {
    constructor(props: HeadersProps) {
        super(props);
        this.state = {
            mobileMenuOpen: false,
            isDropdownOpen: false,
        };
    }

    componentDidMount() {
        document.addEventListener('click', this.handleClickOutside);
    }

    componentWillUnmount() {
        document.removeEventListener('click', this.handleClickOutside);
    }

    handleClickOutside = (event: MouseEvent) => {
        const menu = document.getElementById('user-dropdown');
        if (menu && !menu.contains(event.target as Node)) {
            this.setState({ isDropdownOpen: false });
        }
    };

    toggleMobileMenu = () => {
        this.setState((prevState) => ({
            mobileMenuOpen: !prevState.mobileMenuOpen,
        }));
    };

    toggleDropdown = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        event.stopPropagation();
        this.setState((prevState) => ({
            isDropdownOpen: !prevState.isDropdownOpen,
        }));
    };

    render() {
        const { mobileMenuOpen, isDropdownOpen } = this.state;
        const { username, setUsername, onSearch } = this.props;

        return (
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex-1 flex items-center justify-between">
                            <div className="flex-shrink-0 flex items-center">
                                <h1 className="text-2xl font-bold text-pink-600">InstaView</h1>
                            </div>

                            {/* Search Form - Desktop */}
                            <div className="hidden md:flex-1 md:flex md:justify-center px-4">
                                <form onSubmit={onSearch} className="w-full max-w-xl">
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <SearchIcon />
                                        </div>
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                                            placeholder="Search Instagram username..."
                                        />
                                    </div>
                                </form>
                            </div>

                            {/* User Dropdown */}
                            <div className="hidden md:ml-4 md:flex-shrink-0 md:flex md:items-center">
                                <div className="relative" id="user-dropdown">
                                    <button
                                        type="button"
                                        className="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                                        onClick={() => this.setState({ isDropdownOpen: !isDropdownOpen })}
                                    >
                                        <span className="sr-only">Open user menu</span>
                                        <div className="h-8 w-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                                            <UserIcon />
                                        </div>
                                    </button>
                                    {isDropdownOpen && (
                                        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                                            <a
                                                href="#"
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                                                role="menuitem"
                                            >
                                                <span className="flex items-center">
                                                    <span className="mr-2">
                                                        <UserIcon size={16} />
                                                    </span>
                                                    Profile
                                                </span>
                                            </a>
                                            <a
                                                href="#"
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                                                role="menuitem"
                                            >
                                                <span className="flex items-center">
                                                    <span className="mr-2">
                                                        <LogOutIcon size={16} />
                                                    </span>
                                                    Sign out
                                                </span>
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex items-center md:hidden">
                            <button
                                onClick={() => this.setState({ mobileMenuOpen: !mobileMenuOpen })}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-pink-500"
                            >
                                <span className="sr-only">Open main menu</span>
                                {mobileMenuOpen ? (
                                    <XIcon />
                                ) : (
                                    <MenuIcon />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-200">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <form onSubmit={onSearch} className="px-2">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <SearchIcon />
                                    </div>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                                        placeholder="Search Instagram username..."
                                    />
                                </div>
                            </form>
                        </div>
                        <div className="pt-4 pb-3 border-t border-gray-200">
                            <div className="flex items-center px-4">
                                <div className="flex-shrink-0">
                                    <div className="h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center">
                                        <UserIcon size={20} />
                                    </div>
                                </div>
                                <div className="ml-3">
                                    <div className="text-base font-medium text-gray-800">Guest User</div>
                                    <div className="text-sm font-medium text-gray-500">Search profiles to view</div>
                                </div>
                            </div>
                            <div className="mt-3 space-y-1">
                                <a
                                    href="#"
                                    className="block px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100 flex items-center"
                                >
                                    <div className="flex items-center">
                                        <UserIcon size={20} />
                                        <span className="ml-2">Your Profile</span>
                                    </div>
                                </a>
                                <a
                                    href="#"
                                    className="block px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100 flex items-center"
                                >
                                    <div className="flex items-center">
                                        <LogOutIcon />
                                        <span className="ml-2">Sign out</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </header>
        );
    }
}

export default Headers;
