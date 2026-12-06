/**
 * Posts slice — normalized state
 *
 * Why `byId`?
 * Storing posts in an object keyed by `id` lets any component read one post in O(1)
 * without scanning an array. Updates only touch one key, so React-Redux can detect
 * changes cheaply and re-render fewer components.
 *
 * Why `allIds`?
 * Objects are unordered. `allIds` preserves a stable list order (e.g. from the API)
 * for feeds, tables, and calendars without re-fetching or sorting `Object.keys`
 * on every render.
 *
 * Why `selectedPostId` instead of `singlePost`?
 * Duplicating the selected post in a separate `singlePost` object can drift out of
 * sync with `byId` after edits. Storing only the id keeps one source of truth; the
 * full post is always `state.posts.byId[state.posts.selectedPostId]` (when non-null).
 *
 * Normalization and performance:
 * One post update means a new `byId` object with one changed reference inside it,
 * instead of cloning a giant array of posts. That keeps reducers predictable and
 * helps memoized selectors stay fast.
 */

// --- action type constants ---

export const LOAD_POSTS = "posts/LOAD_POSTS";
export const LOAD_POST = "posts/LOAD_POST";
export const CREATE_POST = "posts/CREATE_POST";
export const UPDATE_POST = "posts/UPDATE_POST";
export const DELETE_POST = "posts/DELETE_POST";
export const SET_SELECTED_POST = "posts/SET_SELECTED_POST";
export const CLEAR_SELECTED_POST = "posts/CLEAR_SELECTED_POST";
export const SET_POSTS_LOADING = "posts/SET_POSTS_LOADING";
export const SET_POSTS_ERRORS = "posts/SET_POSTS_ERRORS";
export const CLEAR_POSTS_ERRORS = "posts/CLEAR_POSTS_ERRORS";

// --- action creators ---

export const loadPosts = (posts) => ({
	type: LOAD_POSTS,
	payload: posts,
});

export const loadPost = (post) => ({
	type: LOAD_POST,
	payload: post,
});

export const createPost = (post) => ({
	type: CREATE_POST,
	payload: post,
});

export const updatePost = (post) => ({
	type: UPDATE_POST,
	payload: post,
});

export const deletePost = (postId) => ({
	type: DELETE_POST,
	payload: postId,
});

export const setSelectedPost = (postId) => ({
	type: SET_SELECTED_POST,
	payload: postId,
});

export const clearSelectedPost = () => ({
	type: CLEAR_SELECTED_POST,
});

export const setPostsLoading = (loading) => ({
	type: SET_POSTS_LOADING,
	payload: loading,
});

export const setPostsErrors = (errors) => ({
	type: SET_POSTS_ERRORS,
	payload: errors,
});

export const clearPostsErrors = () => ({
	type: CLEAR_POSTS_ERRORS,
});

// --- helpers This is the code for the posts slice ---

function toErrorList(data, fallbackMessage) {
	if (data && Array.isArray(data.errors)) {
		return data.errors;
	}
	if (data && typeof data.errors === "string") {
		return [data.errors];
	}
	// The Flask posts routes respond with `{ error: "..." }`.
	if (data && typeof data.error === "string") {
		return [data.error];
	}
	return [fallbackMessage];
}

/**
 * UPDATE may return `{ post: { ... } }` or a post object at the top level.
 */
function extractPostFromUpdateResponse(data) {
	if (!data || typeof data !== "object") {
		return null;
	}
	if (data.post) {
		return data.post;
	}
	if (data.id != null) {
		return data;
	}
	return null;
}

// --- thunk action creators ---

/**
 * `filters` maps to the query params supported by GET /api/posts,
 * e.g. `{ status: "published" }`. Empty values are skipped.
 */
export const thunkGetPosts = (filters = {}) => async (dispatch) => {
	dispatch(setPostsLoading(true));
	dispatch(clearPostsErrors());
	try {
		const params = new URLSearchParams();
		Object.entries(filters).forEach(([key, value]) => {
			if (value !== undefined && value !== null && value !== "") {
				params.append(key, value);
			}
		});
		const queryString = params.toString();
		const response = await fetch(`/api/posts${queryString ? `?${queryString}` : ""}`, {
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json().catch(() => ({}));

		if (!response.ok) {
			const errors = toErrorList(
				data,
				"Unable to load posts. Please try again."
			);
			dispatch(setPostsErrors(errors));
			return errors;
		}

		const posts = Array.isArray(data.posts) ? data.posts : [];
		dispatch(loadPosts(posts));
		return null;
	} catch {
		const errors = ["An error occurred. Please try again."];
		dispatch(setPostsErrors(errors));
		return errors;
	} finally {
		dispatch(setPostsLoading(false));
	}
};

export const thunkGetPost = (postId) => async (dispatch) => {
	dispatch(setPostsLoading(true));
	dispatch(clearPostsErrors());
	try {
		const response = await fetch(`/api/posts/${postId}`, {
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json().catch(() => ({}));

		if (!response.ok) {
			const errors = toErrorList(
				data,
				"Unable to load this post. Please try again."
			);
			dispatch(setPostsErrors(errors));
			return errors;
		}

		if (data.post) {
			dispatch(loadPost(data.post));
		}
		return null;
	} catch {
		const errors = ["An error occurred. Please try again."];
		dispatch(setPostsErrors(errors));
		return errors;
	} finally {
		dispatch(setPostsLoading(false));
	}
};

export const thunkCreatePost = (postData) => async (dispatch) => {
	dispatch(setPostsLoading(true));
	dispatch(clearPostsErrors());
	try {
		const response = await fetch("/api/posts", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(postData),
		});
		const data = await response.json().catch(() => ({}));

		if (!response.ok) {
			const errors =
				response.status < 500
					? toErrorList(data, "Unable to create post.")
					: ["An error occurred. Please try again."];
			dispatch(setPostsErrors(errors));
			return errors;
		}

		if (data.post) {
			dispatch(createPost(data.post));
		}
		return null;
	} catch {
		const errors = ["An error occurred. Please try again."];
		dispatch(setPostsErrors(errors));
		return errors;
	} finally {
		dispatch(setPostsLoading(false));
	}
};

export const thunkUpdatePost = (postId, postData) => async (dispatch) => {
	dispatch(setPostsLoading(true));
	dispatch(clearPostsErrors());
	try {
		const response = await fetch(`/api/posts/${postId}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(postData),
		});
		const data = await response.json().catch(() => ({}));

		if (!response.ok) {
			const errors =
				response.status < 500
					? toErrorList(data, "Unable to update post.")
					: ["An error occurred. Please try again."];
			dispatch(setPostsErrors(errors));
			return errors;
		}

		const post = extractPostFromUpdateResponse(data);
		if (post) {
			dispatch(updatePost(post));
		}
		return null;
	} catch {
		const errors = ["An error occurred. Please try again."];
		dispatch(setPostsErrors(errors));
		return errors;
	} finally {
		dispatch(setPostsLoading(false));
	}
};

export const thunkDeletePost = (postId) => async (dispatch) => {
	dispatch(setPostsLoading(true));
	dispatch(clearPostsErrors());
	try {
		const response = await fetch(`/api/posts/${postId}`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json",
			},
		});

		let data = {};
		if (response.status !== 204) {
			data = await response.json().catch(() => ({}));
		}

		if (!response.ok) {
			const errors =
				response.status < 500
					? toErrorList(data, "Unable to delete post.")
					: ["An error occurred. Please try again."];
			dispatch(setPostsErrors(errors));
			return errors;
		}

		dispatch(deletePost(postId));
		return null;
	} catch {
		const errors = ["An error occurred. Please try again."];
		dispatch(setPostsErrors(errors));
		return errors;
	} finally {
		dispatch(setPostsLoading(false));
	}
};

// --- initial state & reducer ---

const initialState = {
	byId: {},
	allIds: [],
	selectedPostId: null,
	loading: false,
	errors: null,
};

function upsertPostInState(state, post) {
	if (!post || post.id == null) {
		return state;
	}

	const nextById = { ...state.byId };
	const prev = nextById[post.id] || {};
	nextById[post.id] = { ...prev, ...post };

	const hasId = state.allIds.includes(post.id);
	const nextAllIds = hasId ? [...state.allIds] : [...state.allIds, post.id];

	return {
		...state,
		byId: nextById,
		allIds: nextAllIds,
	};
}

export default function reducer(state = initialState, action) {
	switch (action.type) {
		case LOAD_POSTS: {
			const posts = Array.isArray(action.payload) ? action.payload : [];
			const nextById = {};
			const nextAllIds = [];
			for (const post of posts) {
				if (post && post.id != null) {
					nextById[post.id] = { ...post };
					nextAllIds.push(post.id);
				}
			}
			return {
				...state,
				byId: nextById,
				allIds: nextAllIds,
			};
		}
		case LOAD_POST:
			return upsertPostInState(state, action.payload);
		case CREATE_POST:
			return upsertPostInState(state, action.payload);
		case UPDATE_POST:
			return upsertPostInState(state, action.payload);
		case DELETE_POST: {
			const postId = action.payload;
			const { [postId]: _removed, ...restById } = state.byId;
			return {
				...state,
				byId: restById,
				allIds: state.allIds.filter((id) => id !== postId),
				selectedPostId:
					state.selectedPostId === postId ? null : state.selectedPostId,
			};
		}
		case SET_SELECTED_POST:
			return {
				...state,
				selectedPostId: action.payload,
			};
		case CLEAR_SELECTED_POST:
			return {
				...state,
				selectedPostId: null,
			};
		case SET_POSTS_LOADING:
			return {
				...state,
				loading: action.payload,
			};
		case SET_POSTS_ERRORS:
			return {
				...state,
				errors: action.payload,
			};
		case CLEAR_POSTS_ERRORS:
			return {
				...state,
				errors: null,
			};
		default:
			return state;
	}
}
