import React from 'react';

const Footer = () => {
    return (
        <footer className="bms-footer">
            <div className="footer-banner">
                <div className="banner-content">
                    <img src="/img/hut.png" alt="" className="hut-icon" />
                    <span className="banner-text"><b>List your Show</b> Got a show, event, activity or a great experience? Partner with us & get listed on BookMyShow</span>
                </div>
                <a href="#" className="contact-btn">Contact today!</a>
            </div>

            <div className="support-strip">
                <div className="support-item">
                    <ion-icon name="headset-outline"></ion-icon>
                    <p>24/7 CUSTOMER CARE</p>
                </div>
                <div className="support-item">
                    <ion-icon name="ticket-outline"></ion-icon>
                    <p>RESEND BOOKING CONFIRMATION</p>
                </div>
                <div className="support-item">
                    <ion-icon name="mail-open-outline"></ion-icon>
                    <p>SUBSCRIBE TO THE NEWSLETTER</p>
                </div>
            </div>

            <div className="footer-links-container">
                <div className="link-category">
                    <h5 className="category-title">MOVIES NOW SHOWING IN MUMBAI</h5>
                    <div className="links-row">
                        <a href="#">O' Romeo</a><a href="#">Assi</a><a href="#">Do Deewane Seher Mein</a><a href="#">Shatak: Sangh Ke 100 Varsh</a><a href="#">Goat</a><a href="#">Mardaani 3</a><a href="#">Border 2</a><a href="#">Tu Yaa Main</a><a href="#">Wuthering Heights</a>
                    </div>
                </div>
                {/* Simplified etc */}
            </div>
        </footer>
    );
};

export default Footer;
