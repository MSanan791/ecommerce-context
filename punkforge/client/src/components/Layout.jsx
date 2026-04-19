import { Outlet } from 'react-router-dom';
import TopAppBar from './TopAppBar';
import SideNavBar from './SideNavBar';
import BottomNavBar from './BottomNavBar';

export default function Layout() {
  return (
    <>
      <TopAppBar />
      <SideNavBar />
      <main className="flex-1 pt-20 md:pt-24 md:pl-64 pb-20 md:pb-8 flex flex-col min-h-screen">
        <Outlet />
      </main>
      <BottomNavBar />
    </>
  );
}
