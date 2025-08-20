import { HeaderIcons } from '../../assets/icons';
import logo from '../../shared/images/Logo.svg';
import './Header.sass'; 


export const Header = () => {
    return (
        <header className='header'>
            <nav className="header__wrapper">
                <ul>
                    <li>🔥 New Drops</li>
                    <li>Men</li>
                    <li>Women</li>
                </ul>
            </nav>
            <div className="header__wrapper">
                <img className='header__wrapper-logo' src={logo} alt="logo" />
            </div>
            <div className="header__wrapper">
                <HeaderIcons select='header__wrapper-icon' id={'search'} />
                <HeaderIcons select='header__wrapper-icon' id={'user'} />
                <span className='header__wrapper-bag'>0</span>
            </div>
        </header>
    )
}
