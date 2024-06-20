import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import './style.scss';
import { ChangeTheme } from "../ChangeTheme";
import { Search } from "../Search";
import { User } from "../User";
import { Cart } from "../Cart";

export const headerLinks = [
    { title: 'projects', link: '' },
    { title: 'work', link: '' },
    { title: 'contact', link: '' }
];

export const genders = [
    { title: 'female', link: '' },
    { title: 'male', link: '' },
    { title: 'child', link: '' }
];

export const categories = [
    { title: 'neu', link: '' },
    { title: 'bekleidung', link: '' },
    { title: 'schuhe', link: '' },
    { title: 'sport', link: '' },
    { title: 'streetwear', link: '' },
    { title: 'accessoires', link: '' }
];

export function Header() {
    // Make header visible by default
    const [prevScrollPos, setPrevScrollPos] = useState(0);
    const [visible, setVisible] = useState(true);
    let count = 3;

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.pageYOffset;
            setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
            setPrevScrollPos(currentScrollPos);
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, [prevScrollPos]);

    return (
        <>
            {/* Upper half: left side: gender selection, middle: logo, right side: profile, cart */}
            <div className="header" style={{ transform: visible ? 'translateY(0%)' : 'translateY(-100%)', transition: 'transform 0.5s ease' }}>
                <ul className="header__items">
                    <a className="header__logo" href="/">
                        HackShop
                    </a>
                    <span>
                        <Search />
                        <User />
                        <Link to="/cart">
                            <Cart count={count} />
                        </Link>
                    </span>
                </ul>

            </div>
        </>
    );
}
