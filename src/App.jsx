import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SubNavbar from './components/SubNavbar';
import Sidebar from './components/Sidebar';
import LoginModal from './components/LoginModal';
import Carousel from './components/Carousel';
import Movies from './components/Movies';
import Entertainment from './components/Entertainment';
import Footer from './components/Footer';

function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    useEffect(() => {
        document.body.className = theme;
    }, [theme]);

    // Handle strip image and other wrapper elements
    return (
        <div className={`wrapper ${theme}`}>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <div className="content">
                <Navbar
                    onOpenModal={() => setIsModalOpen(true)}
                    onOpenSidebar={() => setIsSidebarOpen(true)}
                    theme={theme}
                    toggleTheme={toggleTheme}
                />
                <SubNavbar />

                <Carousel />

                <Movies />

                <div className="strip">
                    <img src="/img/strip.webp" style={{ height: '105px' }} alt="Strip" />
                </div>

                <Entertainment />
                <Footer />
            </div>

            <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}

export default App;
