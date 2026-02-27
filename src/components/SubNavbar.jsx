import React from 'react';

const SubNavbar = () => {
    return (
        <nav className="subnavbar">
            <ul className='navitem'>
                <li><a href='#Movies'>Movies</a></li>
                <li><a href='#Movies'>Stream<span>NEW</span></a></li>
                <li><a href='#Movies'>Events</a></li>
                <li><a href='#Movies'>Plays</a></li>
                <li><a href='#Movies'>Sports</a></li>
                <li><a href='#Movies'>Activities</a></li>
                <li><a href='#Movies'>Buzz</a></li>
            </ul>
            <ul className='navitem1'>
                <li><a href='#Movies'>ListYourShow<span>NEW</span></a></li>
                <li><a href='#Movies'>Corporates</a></li>
                <li><a href='#Movies'>Offers</a></li>
                <li><a href='#Movies'>Gift Cards</a></li>
            </ul>
        </nav>
    );
};

export default SubNavbar;
