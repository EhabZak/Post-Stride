import { useState, useEffect, useRef } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/session';
import './CreatePostDashboard.css';
import logo from '../../assets/logos/post-logo.png';

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const postNavIcons = {
  calendar: (
    <svg {...iconProps}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  ),
  all: (
    <svg {...iconProps}>
      <rect x="3.5" y="4" width="6" height="6" rx="1.5" />
      <rect x="3.5" y="14" width="6" height="6" rx="1.5" />
      <path d="M13.5 6h7M13.5 9h7M13.5 16h7M13.5 19h7" />
    </svg>
  ),
  scheduled: (
    <svg {...iconProps}>
      <path d="M20 12V7.5a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h4.5" />
      <path d="M4 9.5h16M8 2.5v4M16 2.5v4" />
      <circle cx="17" cy="17" r="4.5" />
      <path d="M17 14.8V17l1.5 1" />
    </svg>
  ),
  posted: (
    <svg {...iconProps}>
      <rect x="4" y="3.5" width="16" height="17" rx="3" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  ),
  drafts: (
    <svg {...iconProps}>
      <path d="M13 3.5H7a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V11" />
      <path d="M17.5 3l3.5 3.5-8 8H9.5V11z" />
    </svg>
  ),
};

const PLACEHOLDER_HREF = '#';

// Items with a `to` path are real routes; the rest are placeholders for now.
const navSections = [
  {
    title: 'Create',
    items: [
      { label: 'New post', to: '/dashboard' },
      { label: 'Studio' },
      { label: 'Bulk tools' },
    ],
  },
  {
    title: 'Posts',
    items: [
      { label: 'Calendar', icon: postNavIcons.calendar },
      { label: 'All', to: '/dashboard/posts', icon: postNavIcons.all },
      { label: 'Scheduled', to: '/dashboard/posts/scheduled', icon: postNavIcons.scheduled },
      { label: 'Posted', to: '/dashboard/posts/posted', icon: postNavIcons.posted },
      { label: 'Drafts', to: '/dashboard/posts/drafts', icon: postNavIcons.drafts },
    ],
  },
  {
    title: 'Workspace',
    items: [{ label: 'Connections' }, { label: 'Teams' }],
  },
  {
    title: 'Configuration',
    items: [{ label: 'Settings' }, { label: 'API Keys' }],
  },
  {
    title: 'Support',
    items: [
      { label: 'Share feedback' },
      { label: 'Earn 30% referral' },
      { label: 'Stay updated' },
      { label: 'Growth guide' },
      { label: 'Docs' },
    ],
  },
];

const menuIcons = {
  settings: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  ),
  plans: (
    <svg {...iconProps}>
      <rect x="4" y="3" width="16" height="18" rx="3" />
      <path d="M9 17l3-9 3 9M10 14h4" />
    </svg>
  ),
  support: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4M12 17.5h.01" />
    </svg>
  ),
  billing: (
    <svg {...iconProps}>
      <path d="M4 7a2 2 0 0 1 2-2h12v4" />
      <path d="M4 7v10a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1H6a2 2 0 0 1-2-2z" />
      <circle cx="16" cy="14" r="1" />
    </svg>
  ),
  logout: (
    <svg {...iconProps}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5M21 12H9" />
    </svg>
  ),
};

const profileMenuItems = [
  { label: 'Settings', route: '/settings', icon: menuIcons.settings },
  { label: 'Plans', route: '/plans', icon: menuIcons.plans },
  { label: 'Support', route: '/support', icon: menuIcons.support },
  { label: 'Billing', route: '/billing', icon: menuIcons.billing },
];

const formatPlan = (plan) => {
  if (!plan) return 'Free Plan';
  const name = String(plan).replace(/[_-]+/g, ' ').trim();
  const titled = name.charAt(0).toUpperCase() + name.slice(1);
  return /plan$/i.test(titled) ? titled : `${titled} Plan`;
};

const DashboardSidebar = () => {
  const history = useHistory();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.session.user);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const displayName = user?.username || 'User';
  const initial = displayName.charAt(0).toUpperCase();
  const planLabel = formatPlan(user?.plan);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handleMenuItemClick = (route) => {
    setMenuOpen(false);
    history.push(route);
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    await dispatch(logout());
    history.push('/');
  };

  return (
    <aside className="ps-sidebar">
      <div className="ps-sidebar-top">
        <div className="ps-brand">
          <div className="ps-brand-icon" aria-hidden="true">
            <img id="logo-image2" src={logo} alt="logo" />
          </div>
        </div>
        <div className="ps-workspace">
          <span className="ps-workspace-label">Workspace</span>
          <button type="button" className="ps-workspace-selector">
            <span className="ps-workspace-name">main</span>
            <svg
              className="ps-icon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </button>
        </div>
        <button
          type="button"
          className="ps-create-btn"
          onClick={() => history.push('/posts/new')}
        >
          <span className="ps-create-btn-icon" aria-hidden="true">
            +
          </span>
          Create post
        </button>
      </div>

      <nav className="ps-sidebar-sections">
        {navSections.map((section) => (
          <div className="ps-nav-group" key={section.title}>
            <span className="ps-nav-group-title">{section.title}</span>
            <ul className="ps-nav-list">
              {section.items.map((item) => {
                const active = item.to === location.pathname;
                const className = `ps-nav-item${
                  active ? ' ps-nav-item--active' : ''
                }`;
                const content = (
                  <>
                    <span className="ps-nav-item-main">
                      {item.icon}
                      <span className="ps-nav-item-label">{item.label}</span>
                    </span>
                    {active && (
                      <span
                        className="ps-nav-active-indicator"
                        aria-hidden="true"
                      />
                    )}
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.to ? (
                      <Link
                        className={className}
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                      >
                        {content}
                      </Link>
                    ) : (
                      <a className={className} href={PLACEHOLDER_HREF}>
                        {content}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="ps-sidebar-footer" ref={menuRef}>
        <button
          type="button"
          className="ps-user-trigger"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="ps-user">
            <span className="ps-avatar" aria-hidden="true">
              {initial}
            </span>
            <span className="ps-user-details">
              <span className="ps-user-name">{displayName}</span>
              <span className="ps-user-plan">{planLabel}</span>
            </span>
          </span>
          <svg
            className="ps-user-menu-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="2.5" />
            <circle cx="16" cy="8" r="2.5" />
            <circle cx="8" cy="16" r="2.5" />
            <circle cx="16" cy="16" r="2.5" />
          </svg>
        </button>

        {menuOpen && (
          <ul className="ps-user-menu" role="menu">
            {profileMenuItems.map((item) => (
              <li key={item.label} role="none">
                <button
                  type="button"
                  role="menuitem"
                  className="ps-user-menu-item"
                  onClick={() => handleMenuItemClick(item.route)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
            <li role="none">
              <button
                type="button"
                role="menuitem"
                className="ps-user-menu-item ps-user-menu-item--danger"
                onClick={handleLogout}
              >
                {menuIcons.logout}
                <span>Logout</span>
              </button>
            </li>
          </ul>
        )}
      </div>
    </aside>
  );
};

export default DashboardSidebar;
