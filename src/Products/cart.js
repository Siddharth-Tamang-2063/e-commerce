import { create } from "zustand";

const usecart = create((set, get) => ({
  cart: [],

  addCart: (product) => {
    const existing = get().cart.find((item) => item.name === product.name);
    if (existing) {
      // if already in cart, increase quantity
      set((state) => ({
        cart: state.cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      }));
    } else {
      // add new product with quantity 1
      set((state) => ({
        cart: [...state.cart, { ...product, quantity: 1 }],
      }));
    }
  },

  removeCart: (productName) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.name !== productName),
    }));
  },

  increaseQuantity: (productName) => {
    set((state) => ({
      cart: state.cart.map((item) =>
        item.name === productName
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    }));
  },

  decreaseQuantity: (productName) => {
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.name === productName
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0), // remove if quantity hits 0
    }));
  },

  clearCart: () => set({ cart: [] }),
}));

export default usecart;