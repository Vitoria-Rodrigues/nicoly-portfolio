import { createBrowserRouter, redirect } from 'react-router';
import RootLayout from '../components/layout/RootLayout/RootLayout';
import { Home } from '../section';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
  {
    path: '*',
    loader: () => redirect('/'),
  },
]);
