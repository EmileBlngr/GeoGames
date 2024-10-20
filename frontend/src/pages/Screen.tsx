import React, { ReactNode } from 'react';
import HeaderNavBar from '../layout/HeaderNavBar';

interface ScreenProps {
  children: ReactNode;
  route?: string;
}
const Screen = ({ children, route }: ScreenProps) => {
  return (
    <div className="globalContainer">
      <div className="backgroundImage" />
      <div className="webContainer">
        <div className="mainContentContainer">
          <HeaderNavBar />
          <div className="onlyContentContainer">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Screen;
