import {
  AdminPanelSettings,
  Apartment,
  Campaign,
  Dashboard,
  DataTable,
  Forum,
  Group,
  History,
  Inventory2,
  Logout,
  Menu,
  Payments,
  ShoppingCart,
} from '@kbiz-ui/icons';

/** 예제 메뉴 아이콘(@kbiz-ui/icons, Google Material Symbols). 장식용이라 읽히지 않는다. */
export const icons = {
  dashboard: <Dashboard size={18} />,
  users: <Group size={18} />,
  order: <ShoppingCart size={18} />,
  building: <Apartment size={18} />,
  notice: <Campaign size={18} />,
  inquiry: <Forum size={18} />,
  code: <DataTable size={18} />,
  shield: <AdminPanelSettings size={18} />,
  history: <History size={18} />,
  product: <Inventory2 size={18} />,
  settlement: <Payments size={18} />,
  logout: <Logout size={18} />,
  menu: <Menu size={20} />,
};
