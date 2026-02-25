import React from 'react';
import { useHistory } from 'react-router-dom';
import './CreatePostDashboard.css';
import logo from '../../assets/logos/post-logo.png';

const navSections = [
  {
    title: 'Create',
    items: [
      { label: 'New post', href: '#', active: true },
      { label: 'Studio', href: '#', active: false },
      { label: 'Bulk tools', href: '#', active: false },
    ],
  },
  {
    title: 'Posts',
    items: [
      { label: 'Calendar', href: '#', active: false },
      { label: 'All', href: '#', active: false },
      { label: 'Scheduled', href: '#', active: false },
      { label: 'Posted', href: '#', active: false },
      { label: 'Drafts', href: '#', active: false },
    ],
  },
  {
    title: 'Workspace',
    items: [
      { label: 'Connections', href: '#', active: false },
      { label: 'Teams', href: '#', active: false },
    ],
  },
  {
    title: 'Configuration',
    items: [
      { label: 'Settings', href: '#', active: false },
      { label: 'API Keys', href: '#', active: false },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Share feedback', href: '#', active: false },
      { label: 'Earn 30% referral', href: '#', active: false },
      { label: 'Stay updated', href: '#', active: false },
      { label: 'Growth guide', href: '#', active: false },
      { label: 'Docs', href: '#', active: false },
    ],
  },
];

const postCards = [
  {
    type: 'text',
    title: 'Text Post',
    platforms: ['X', 'LI', 'FB', 'IG', 'YT', 'TT'],
    route: '/posts/new?type=text',
  },
  {
    type: 'image',
    title: 'Image Post',
    platforms: ['IG', 'FB', 'PIN', 'TT'],
    route: '/posts/new?type=image',
  },
  {
    type: 'video',
    title: 'Video Post',
    platforms: ['YT', 'IG', 'FB', 'TT'],
    route: '/posts/new?type=video',
  },
];

const cardIconMap = {
  text: (
    <svg className="ps-card-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="10" width="36" height="4" rx="2" />
      <rect x="6" y="20" width="24" height="4" rx="2" />
      <rect x="6" y="30" width="18" height="4" rx="2" />
    </svg>
  ),
  image: (
    <svg className="ps-card-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="12" width="32" height="24" rx="4" />
      <circle cx="20" cy="22" r="4" />
      <path d="M14 34l6-8 6 6 6-4 6 6" />
    </svg>
  ),
  video: (
    <svg className="ps-card-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="14" width="24" height="20" rx="4" />
      <polygon points="20,20 30,24 20,28" />
      <rect x="34" y="18" width="6" height="12" rx="2" />
    </svg>
  ),
};

const CreatePostDashboard = () => {
  const history = useHistory();

  const handleCardClick = (route, fallbackLabel) => {
    if (history && typeof history.push === 'function') {
      history.push(route);
    } else {
      // eslint-disable-next-line no-console
      console.log(`Navigate to ${fallbackLabel} via ${route}`);
    }
  };

  return (
    <div className="ps-layout">
      <aside className="ps-sidebar">
        <div className="ps-sidebar-top">
          <div className="ps-brand">
            <div className="ps-brand-icon" aria-hidden="true">
              <img id= "logo-image2" src= {logo} alt="logo"/>
            </div>
            {/* <span className="ps-brand-name">post stride</span> */}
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
                <path d="M4 6l4 4 4-4" /> {/* this is the down arrow */}
              </svg>
            </button>
          </div>
          <button type="button" className="ps-create-btn">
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
                {section.items.map((item) => (
                  <li key={item.label}>
                    <a
                      className={`ps-nav-item${
                        item.active ? ' ps-nav-item--active' : ''
                      }`}
                      href={item.href}
                      aria-current={item.active ? 'page' : undefined}
                    >
                      <span className="ps-nav-item-label">{item.label}</span>
                      {item.active && (
                        <span
                          className="ps-nav-active-indicator"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="ps-sidebar-footer">
          <div className="ps-user">
            <div className="ps-avatar" aria-hidden="true">
              E
            </div>
            <div className="ps-user-details">
              <span className="ps-user-name">EhabZaki</span>
              <span className="ps-user-plan">Starter Plan</span>
            </div>
          </div>
          <button type="button" className="ps-user-settings" aria-label="Profile settings">
            <svg className="ps-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 6l4 4-4 4" />
            </svg>
          </button>
        </div>
      </aside>

      <main className="ps-main">
        <header className="ps-main-header">
          <h1 className="ps-main-title">Create a new post</h1>
        </header>

        <section className="ps-card-grid">
          {postCards.map((card) => (
            <button
              type="button"
              key={card.type}
              className="ps-card"
              onClick={() => handleCardClick(card.route, card.title)}
              aria-label={`Create a ${card.title.toLowerCase()}`}
            >
              <div className="ps-card-icon-wrapper">
                {cardIconMap[card.type]}
              </div>
              <div className="ps-card-title">{card.title}</div>
              <div className="ps-card-platforms">
                {card.platforms.map((platform) => (
                  <span className="ps-platform-icon" key={platform}>
                    {platform}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </section>

        <div className="ps-helper-row">
          <span className="ps-status-dot" aria-hidden="true" />
          <span className="ps-helper-text">
            You can connect more accounts{' '}
            <a href="#connect" className="ps-helper-link">
              here
            </a>
          </span>
        </div>
      </main>
    </div>
  );
};

export default CreatePostDashboard;
