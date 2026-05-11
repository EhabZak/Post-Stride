
This project utilizes Redux for managing state. The utilized store shape for managing state is represented below.

## Overall Shape: {session, listings, reviews, bookings}

```js
store = {
  session: {},

  posts: {
    byId: {
      [postId]: {
        id: postId,
        caption: "",
        mediaUrls: [],
        status: "draft", // draft, scheduled, publishing, published, failed
        scheduledAt: null,
        publishedAt: null,
        ownerId: null,
        workspaceId: null,
        connectionIds: [],
        createdAt: "",
        updatedAt: ""
      }
    },
    allIds: [],
    selectedPostId: null, // use this instead of singlePost slice 
    loading: false,
    errors: null
  },

  users: {
    byId: {},
    allIds: []
  },

  workspaces: {
    byId: {
      [workspaceId]: {
        id: workspaceId,
        name: "",
        ownerId: null,
        memberIds: [],
        connectionIds: []
      }
    },
    allIds: [],
    currentWorkspaceId: null
  },

  connections: {
    byId: {
      [connectionId]: {
        id: connectionId,
        platform: "", // instagram, linkedin, x, tiktok
        accountName: "",
        workspaceId: null,
        connected: true
      }
    },
    allIds: []
  },

  teams: {
    byId: {
      [teamMemberId]: {
        id: teamMemberId,
        userId: null,
        workspaceId: null,
        role: "member"
      }
    },
    allIds: []
  },

  calendar: {
    view: "month", // month, week, day
    selectedDate: null,
    visibleRange: {
      start: null,
      end: null
    },
    postIds: []
  },

  settings: {
    profile: {},
    workspace: {},
    notifications: {}
  },

  billing: {
    plan: null,
    status: null
  },

  apiKeys: {
    byId: {},
    allIds: []
  },

  support: {
    feedbackLoading: false,
    feedbackErrors: null
  },

  ui: {
    modal: null,
    loading: false,
    sidebarOpen: true,
    errors: null
  }
};
```
