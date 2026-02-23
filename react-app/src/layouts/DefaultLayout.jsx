import React from 'react';
import Navigation from '../components/Navigation';

const DefaultLayout = ({ children, isLoaded }) => (
  <>
    <Navigation isLoaded={isLoaded} />
    <div className="default-layout__content">{children}</div>
  </>
);

export default DefaultLayout;
