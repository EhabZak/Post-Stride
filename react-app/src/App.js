import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Switch } from "react-router-dom";
import SignupFormPage from "./components/SignupFormPage";
import LoginFormPage from "./components/LoginFormPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { authenticate } from "./store/session";
import LandingPage from "./components/pages/LandingPage";
import CreatePostDashboard from "./components/dashboard/CreatePostDashboard";
import AllPosts from "./components/dashboard/AllPosts";
import NewPost from "./components/dashboard/NewPost";
import DefaultLayout from "./layouts/DefaultLayout";
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  const dispatch = useDispatch();
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    dispatch(authenticate()).then(() => setIsLoaded(true));
  }, [dispatch]);

  if (!isLoaded) {
    return null;
  }

  return (
    <Switch>
      <ProtectedRoute path="/posts/new">
        <DashboardLayout>
          <NewPost />
        </DashboardLayout>
      </ProtectedRoute>
      <ProtectedRoute path="/dashboard/posts/posted">
        <DashboardLayout>
          <AllPosts
            title="Posted"
            status="published"
            emptyMessage="You don't have any posted posts yet."
          />
        </DashboardLayout>
      </ProtectedRoute>
      <ProtectedRoute path="/dashboard/posts/scheduled">
        <DashboardLayout>
          <AllPosts
            title="Scheduled"
            status="scheduled"
            emptyMessage="You don't have any scheduled posts yet."
          />
        </DashboardLayout>
      </ProtectedRoute>
      <ProtectedRoute path="/dashboard/posts/drafts">
        <DashboardLayout>
          <AllPosts
            title="Drafts"
            status="draft"
            emptyMessage="You don't have any drafts yet."
          />
        </DashboardLayout>
      </ProtectedRoute>
      <ProtectedRoute path="/dashboard/posts">
        <DashboardLayout>
          <AllPosts />
        </DashboardLayout>
      </ProtectedRoute>
      <ProtectedRoute path="/dashboard">
        <DashboardLayout>
          <CreatePostDashboard />
        </DashboardLayout>
      </ProtectedRoute>
      <Route path="/login">
        <DefaultLayout isLoaded={isLoaded}>
          <LoginFormPage />
        </DefaultLayout>
      </Route>
      <Route path="/signup">
        <DefaultLayout isLoaded={isLoaded}>
          <SignupFormPage />
        </DefaultLayout>
      </Route>
      <Route exact path="/">
        <DefaultLayout isLoaded={isLoaded}>
          <LandingPage />
        </DefaultLayout>
      </Route>
    </Switch>
  );
}

export default App;
