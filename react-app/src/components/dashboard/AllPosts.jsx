import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardSidebar from './DashboardSidebar';
import { thunkGetPosts } from '../../store/posts';
import './CreatePostDashboard.css';
import './AllPosts.css';

const STATUS_LABELS = {
  draft: 'Draft',
  scheduled: 'Scheduled',
  publishing: 'Publishing',
  published: 'Posted',
  partially_published: 'Partially posted',
  failed: 'Failed',
  canceled: 'Canceled',
};

const formatDate = (iso) => {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

// Lists the current user's posts. Pass `status` (e.g. "published") to only
// load posts with that status from the backend.
const AllPosts = ({
  title = 'All posts',
  status,
  emptyMessage = "You don't have any posts yet.",
}) => {
  const dispatch = useDispatch();
  const { byId, allIds, loading, errors } = useSelector((state) => state.posts);
  const posts = allIds.map((id) => byId[id]);

  useEffect(() => {
    dispatch(thunkGetPosts({ status }));
  }, [dispatch, status]);

  return (
    <div className="ps-layout">
      <DashboardSidebar />

      <main className="ps-main">
        <header className="ps-main-header">
          <h1 className="ps-main-title">{title}</h1>
        </header>

        {errors && (
          <div className="ps-posts-error" role="alert">
            {errors.join(' ')}
          </div>
        )}

        {loading && posts.length === 0 && (
          <p className="ps-posts-empty">Loading posts...</p>
        )}

        {!loading && !errors && posts.length === 0 && (
          <p className="ps-posts-empty">{emptyMessage}</p>
        )}

        <ul className="ps-posts-list">
          {posts.map((post) => {
            const when = formatDate(post.scheduled_time);
            const platforms = post.platforms || [];
            const mediaCount = (post.media || []).length;
            return (
              <li className="ps-post-row" key={post.id}>
                <div className="ps-post-row-main">
                  <p className="ps-post-caption">
                    {post.caption || 'No caption'}
                  </p>
                  <div className="ps-post-meta">
                    {when && <span>{when}</span>}
                    {platforms.length > 0 && (
                      <span>
                        {platforms.map((p) => p.platform_name).join(', ')}
                      </span>
                    )}
                    {mediaCount > 0 && (
                      <span>
                        {mediaCount} media file{mediaCount > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>
                <span
                  className={`ps-post-status ps-post-status--${post.status}`}
                >
                  {STATUS_LABELS[post.status] || post.status}
                </span>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
};

export default AllPosts;
