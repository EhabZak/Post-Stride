import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import DashboardSidebar from './DashboardSidebar';
import { thunkCreatePost } from '../../store/posts';
import './CreatePostDashboard.css';
import './NewPost.css';

const TYPE_LABELS = {
  text: 'Text post',
  image: 'Image post',
  video: 'Video post',
};

const NewPost = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const { search } = useLocation();
  const type = new URLSearchParams(search).get('type');
  const heading = TYPE_LABELS[type] || 'New post';

  const [caption, setCaption] = useState('');
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSaving(true);
    // POST /api/posts - the backend defaults the status to "draft".
    const result = await dispatch(
      thunkCreatePost({ caption: caption.trim(), status: 'draft' })
    );
    setSaving(false);
    if (result) {
      setErrors(result);
      return;
    }
    history.push('/dashboard/posts/drafts');
  };

  return (
    <div className="ps-layout">
      <DashboardSidebar />

      <main className="ps-main">
        <header className="ps-main-header">
          <h1 className="ps-main-title">{heading}</h1>
        </header>

        <form className="ps-new-post-form" onSubmit={handleSubmit}>
          {errors.length > 0 && (
            <div className="ps-posts-error" role="alert">
              {errors.join(' ')}
            </div>
          )}

          <label className="ps-new-post-label" htmlFor="post-caption">
            Caption
          </label>
          <textarea
            id="post-caption"
            className="ps-new-post-textarea"
            rows={8}
            placeholder="What do you want to share?"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          <div className="ps-new-post-actions">
            <button
              type="button"
              className="ps-new-post-cancel"
              onClick={() => history.push('/dashboard')}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="ps-new-post-submit"
              disabled={saving || !caption.trim()}
            >
              {saving ? 'Saving...' : 'Save as draft'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default NewPost;
