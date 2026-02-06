
export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  category: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  icon?: string;
  items: MenuItem[];
}
