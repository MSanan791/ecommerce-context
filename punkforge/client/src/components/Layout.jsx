import { Outlet } from 'react-router-dom';
import TopAppBar from './TopAppBar';
import SideNavBar from './SideNavBar';
import BottomNavBar from './BottomNavBar';

export default function Layout() {
  return (
    <>
      <TopAppBar />
      <SideNavBar />
      {/*
        Based on HTML designs:
        Main content has classes like `lg:pl-64 pt-24 min-h-screen`
      */}
      <main className="lg:pl-64 pt-24 min-h-screen">
        <Outlet />
      </main>
      <BottomNavBar />
    </>
  );
}
