export type MenuItem = {
  id: number;
  name: string;
  price: number;
  category: string;
};

export const menuData: MenuItem[] = [
  // Chai
  { id: 1, name: "Normal Chai", price: 10, category: "Chai" },
  { id: 2, name: "Ginger Chai", price: 15, category: "Chai" },
  { id: 3, name: "Masala Chai", price: 20, category: "Chai" },

  // Hot Coffee
  { id: 4, name: "Black Hot Coffee", price: 20, category: "Hot Coffee" },
  { id: 5, name: "Hot Coffee", price: 30, category: "Hot Coffee" },

  // Cold Coffee
  { id: 6, name: "Black Ice Coffee", price: 50, category: "Cold Coffee" },
  { id: 7, name: "Cold Coffee", price: 60, category: "Cold Coffee" },
  { id: 8, name: "Dark Cold Coffee", price: 70, category: "Cold Coffee" },
  { id: 9, name: "Brownie Cold Coffee", price: 100, category: "Cold Coffee" },

  // Sandwich
  { id: 10, name: "Masala Sandwich", price: 60, category: "Sandwich" },
  { id: 11, name: "Veg Sandwich", price: 70, category: "Sandwich" },
  { id: 12, name: "Masala Cheese Sandwich", price: 80, category: "Sandwich" },
  { id: 13, name: "Veg Cheese Sandwich", price: 80, category: "Sandwich" },
  { id: 14, name: "Cheese Chutney Sandwich", price: 70, category: "Sandwich" },

  // Pizza
  { id: 15, name: "Maggi Pizza", price: 80, category: "Pizza" },
  { id: 16, name: "Onion Pizza", price: 100, category: "Pizza" },
  { id: 17, name: "Cheese Corn Pizza", price: 110, category: "Pizza" },
  { id: 18, name: "Onion & Capsicum Pizza", price: 100, category: "Pizza" },
  { id: 19, name: "Paneer Pizza", price: 120, category: "Pizza" },

  // French Fries
  { id: 20, name: "Salted Fries", price: 60, category: "French Fries" },
  { id: 21, name: "Peri Peri Fries", price: 80, category: "French Fries" },
  { id: 22, name: "Masala Fries", price: 80, category: "French Fries" },

  // Maggi
  { id: 23, name: "Plain Maggi", price: 40, category: "Maggi" },
  { id: 24, name: "Vegetable Maggi", price: 60, category: "Maggi" },
  { id: 25, name: "Veg Cheese Corn Maggi", price: 80, category: "Maggi" },
  { id: 26, name: "Punjabi Tadka Maggi", price: 90, category: "Maggi" },
  { id: 27, name: "Tandoori Paneer Maggi", price: 100, category: "Maggi" },

  // Sandwich (right column)
  { id: 28, name: "Veg Cheese Corn Sandwich", price: 90, category: "Sandwich" },
  { id: 29, name: "Pizza Cheese Sandwich", price: 120, category: "Sandwich" },
  { id: 30, name: "Paneer Tikka Sandwich", price: 90, category: "Sandwich" },
  { id: 31, name: "Tandoori Sandwich", price: 90, category: "Sandwich" },
  { id: 32, name: "Paneer Chutney Sandwich", price: 90, category: "Sandwich" },
];
