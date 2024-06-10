import React, { Component } from 'react'
import './Headers.css'
import user from '../../Assets/Icons/user.jpg';
import logo from '../../Assets/Icons/logo.jpg';

interface HeadersState {
    mobileMenuOpen: boolean;
    isDropdownOpen: boolean;
}

class Headers extends Component<{}, HeadersState> {
    constructor(props: {}) {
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
        this.setState(prevState => ({
            mobileMenuOpen: !prevState.mobileMenuOpen
        }));
    };

    toggleDropdown = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        event.stopPropagation();
        this.setState(prevState => ({
            isDropdownOpen: !prevState.isDropdownOpen
        }));
    };

    render() {
        const { isDropdownOpen } = this.state;
        return (
            <header className="bg-white shadow">
                <div className="container mx-auto px-4 py-2 flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center space-x-4">
                        <img src={ logo } alt="Site Logo" className="h-20 w-20" />
                        { /* <span className="text-xl font-semibold text-gray-700">YourSite</span> */}
                    </div>

                    {/* Search Bar */}
                    <div className="flex-1 mx-4">
                        <div className="relative">
                            <input type="text" className="w-full border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:border-blue-500" placeholder="Search..." />
                            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex space-x-4">
                        <a href="#" className="text-gray-700 hover:text-blue-500">Home</a>
                        <a href="#" className="text-gray-700 hover:text-blue-500">About</a>
                        <a href="#" className="text-gray-700 hover:text-blue-500">Services</a>
                        <a href="#" className="text-gray-700 hover:text-blue-500">Contact</a>
                    </nav>

                    {/* Login/Signup Icons */}
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <button onClick={this.toggleDropdown} className="text-gray-700 ml-4 hover:text-blue-500 focus:outline-none">
                                <img src={user} alt="User" className="h-6 w-6" />
                            </button>
                            {isDropdownOpen && (
                                <div id="user-dropdown" className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Login</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Register</a>
                                </div>
                            )}
                        </div>
                        <a href="#" className="text-gray-700 hover:text-blue-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12m-9 0a9 9 0 1118 0 9 9 0 01-18 0m9-5a5 5 0 110 10 5 5 0 010-10zm0 6v3m0-8h.01" />
                            </svg>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={this.toggleMobileMenu} className="text-gray-700 focus:outline-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {this.state.mobileMenuOpen && (
                    <nav className="md:hidden">
                        <a href="#" className="block px-4 py-2 text-gray-700 hover:text-blue-500">Home</a>
                        <a href="#" className="block px-4 py-2 text-gray-700 hover:text-blue-500">About</a>
                        <a href="#" className="block px-4 py-2 text-gray-700 hover:text-blue-500">Services</a>
                        <a href="#" className="block px-4 py-2 text-gray-700 hover:text-blue-500">Contact</a>
                    </nav>
                )}
            </header>
        );
    }
}

export default Headers;
