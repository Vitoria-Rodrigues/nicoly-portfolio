import { Outlet } from 'react-router';
import NavBar from '../NavBar/NavBar';

const RootLayout = () => {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
};

export default RootLayout;
