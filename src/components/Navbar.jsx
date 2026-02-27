import React from 'react';

const Navbar = ({ onOpenModal, onOpenSidebar, theme, toggleTheme }) => {
    return (
        <nav className="navbar">
            <img src="/img/logo.png" className="brand-logo" alt="BookMyShow" />
            <div className='input'>
                <ion-icon name="search"></ion-icon>
                <input
                    className='search'
                    placeholder='Search for Movies, Events, Plays, Sports, and Activities'
                />
            </div>
            <div className="right-container">
                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'none',
                        border: '1px solid #ccc',
                        color: 'white',
                        marginRight: '15px',
                        borderRadius: '4px',
                        padding: '2px 8px',
                        fontSize: '12px'
                    }}
                >
                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </button>
                <a href="#" className="location">Mumbai <ion-icon name="caret-down-sharp"></ion-icon></a>
                <button className="signin" onClick={onOpenModal}>Signin</button>

                <a href="#" className="btn-customized open-menu" onClick={(e) => { e.preventDefault(); onOpenSidebar(); }}>
                    <ion-icon name="menu-outline"></ion-icon>
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
