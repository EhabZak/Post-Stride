import { useHistory } from 'react-router-dom';
import DashboardSidebar from './DashboardSidebar';
import './CreatePostDashboard.css';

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
      <DashboardSidebar />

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
