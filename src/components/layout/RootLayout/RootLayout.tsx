import { Outlet } from 'react-router';
import NavBar from '../NavBar/NavBar';

const RootLayout = () => {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default RootLayout;
