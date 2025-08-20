import user_icon from '../../../shared/icons/header-icons/User.svg';
import search_icon from '../../../shared/icons/header-icons/Search.svg';

export const HeaderIcons = ({ id, select }) => {
    switch (id) {
        case 'user':
            return <img
                src={user_icon}
                alt="user"
                aria-label='user'
                className={select}
            />
        case 'search':
            return <img
                src={search_icon}
                alt="search"
                aria-label='search'
                className={select}
            />
        default:
            return null;
    }
}
