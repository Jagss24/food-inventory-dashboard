import UIDrawer from "@/components/ui/Drawer/UIDrawer";
import SidebarContent from "./SidebarContent";

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar = ({ mobileOpen, onMobileClose }: SidebarProps) => (
  <>
    <aside
      className="fixed inset-y-0 left-0 hidden w-64 border-r bg-surface lg:block"
      aria-label="Application sidebar"
    >
      <SidebarContent />
    </aside>

    <UIDrawer
      open={mobileOpen}
      onClose={onMobileClose}
      title="Application navigation"
    >
      <SidebarContent onNavigate={onMobileClose} showCloseButton />
    </UIDrawer>
  </>
);

export default Sidebar;
