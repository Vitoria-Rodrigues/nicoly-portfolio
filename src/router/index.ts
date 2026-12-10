import { createBrowserRouter, redirect } from 'react-router';
import App from '../App';
import RootLayout from '../components/layout/RootLayout/RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: App,
      },
    ],
  },
  {
    path: '*',
    loader: () => redirect('/'),
  },
]);
