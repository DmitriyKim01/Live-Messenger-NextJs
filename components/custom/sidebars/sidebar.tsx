import {DesktopSidebarComponent } from '@/components/custom/sidebars/desktop';

export default async function SidebarComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <div className="h-full">
        <DesktopSidebarComponent/>  
        
        <main className="lg:pl-20 h-full">
        {children}
        </main>
        </div>
  );
}
