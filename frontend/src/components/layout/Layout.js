import { Sidebar } from './Sidebar';

export function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="flex-1 p-6 md:p-8 lg:p-12 max-w-7xl mx-auto w-full pt-16 md:pt-8">
        {children}
      </main>
    </div>
  );
}
