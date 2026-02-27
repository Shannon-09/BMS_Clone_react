import React from 'react';

const Sidebar = ({ isOpen, onClose }) => {
    return (
        <>
            <nav className={`sidebar ${isOpen ? 'active' : ''}`}>
                <nav className="sidenavbar">
                    <h1>Hey!</h1>
                </nav>

                <nav className="sidesubnavbar">
                    <img src="/img/rewards.webp" alt="Rewards" />
                    <p>Unlock special offers & great benefits</p>
                    <button className="login">Login / Register</button>
                </nav>

                <a href="#">
                    <div className="lefticon"><ion-icon name="notifications-outline"></ion-icon></div>
                    <div className="text">Notifications</div>
                    <div className="righticon"><ion-icon name="chevron-forward-outline"></ion-icon></div>
                </a>
                <a className="btn-disabled" href="#">
                    <div className="lefticon"><ion-icon name="ticket-outline"></ion-icon></div>
                    <div className="text">Purchase History<br />
                        <div className="subtext">View all your bookings & Purchases</div>
                    </div>
                    <div className="righticon"><ion-icon name="lock-closed-outline"></ion-icon></div>
                </a>
                {/* Simplified for brevity while maintaining look */}
                <a href="#">
                    <div className="lefticon"><ion-icon name="chatbubble-ellipses-outline"></ion-icon></div>
                    <div className="text">Help & Support</div>
                    <div className="righticon"><ion-icon name="chevron-forward-outline"></ion-icon></div>
                </a>
                <a href="#">
                    <div className="lefticon"><ion-icon name="gift-outline"></ion-icon></div>
                    <div className="text">Rewards</div>
                    <div className="righticon"><ion-icon name="chevron-forward-outline"></ion-icon></div>
                </a>
            </nav>
            {isOpen && <div className="overlay active" onClick={onClose}></div>}
        </>
    );
};

export default Sidebar;
