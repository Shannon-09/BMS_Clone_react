import React, { useState } from 'react';

const LoginModal = ({ isOpen, onClose }) => {
    const [mobile, setMobile] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleMobileChange = (e) => {
        const value = e.target.value;
        if (/^\d*$/.test(value) && value.length <= 10) {
            setMobile(value);
            if (value.length === 10) {
                setError('');
            } else if (value.length > 0) {
                setError('Please enter 10 digits');
            }
        }
    };

    return (
        <div id="id01" className="modal" style={{ display: 'block' }}>
            <div className="modal-content">
                <div className="getstart">
                    <h3>Get Started</h3>
                    <span onClick={onClose} className="close" title="Close Modal">
                        <ion-icon name="close-outline"></ion-icon>
                    </span>
                </div>

                <div className="container">
                    <a href="#" className="button">
                        <div className="logo"><img src="/img/googlelogo.svg" alt="Google" /></div>
                        <div className="text">Continue with Google</div>
                    </a>
                    <a href="#" className="button">
                        <div className="logo"><ion-icon name="mail-outline" style={{ fontSize: '22px' }}></ion-icon></div>
                        <div className="text">Continue with Email</div>
                    </a>
                    <a href="#" className="button">
                        <div className="logo"><ion-icon name="logo-apple" style={{ fontSize: '22px' }}></ion-icon></div>
                        <div className="text">Continue with Apple</div>
                    </a>
                </div>
                <h2>OR</h2>

                <div className="phone">
                    <img alt="indian flag" src="/img/indianflag.svg" />
                    <div className="code">+91</div>
                    <input
                        type="tel"
                        placeholder="Continue with mobile number"
                        className="mobileNo"
                        value={mobile}
                        onChange={handleMobileChange}
                    />
                </div>
                {error && <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 45px' }}>{error}</p>}

                <p>I agree to the <u>Terms & Conditions</u> & <u>Privacy Policy</u></p>
            </div>
        </div>
    );
};

export default LoginModal;
