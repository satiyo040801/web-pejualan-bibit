import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

// Masa kedaluwarsa keranjang: 1 hari (24 jam)
const CART_EXPIRY_MS = 24 * 60 * 60 * 1000;

export function CartProvider({ children }) {
  // Stempel waktu & pengecekan kadaluwarsa saat pertama kali load
  const [cartExpiredNotice, setCartExpiredNotice] = useState(false);

  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('rb_cart_items');
      const updatedAt = localStorage.getItem('rb_cart_updated_at');

      if (!saved) return [];

      if (updatedAt) {
        const elapsed = Date.now() - parseInt(updatedAt, 10);
        if (elapsed > CART_EXPIRY_MS) {
          // Keranjang sudah lebih dari 24 jam -> reset otomatis
          localStorage.removeItem('rb_cart_items');
          localStorage.removeItem('rb_cart_updated_at');
          // Set notifikasi untuk user
          setTimeout(() => setCartExpiredNotice(true), 100);
          return [];
        }
      }
      return JSON.parse(saved);
    } catch {
      return [];
    }
  });

  // Riwayat pesanan terakhir di HP ini
  const [lastOrderNumber, setLastOrderNumber] = useState(() => {
    return localStorage.getItem('rb_last_order_number') || '';
  });

  const [recentOrders, setRecentOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('rb_recent_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sinkronisasi items dan timestamp ke localStorage
  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('rb_cart_items', JSON.stringify(items));
      // Jika belum ada timestamp atau baru saja ada item bertambah, perbarui stempel waktu
      if (!localStorage.getItem('rb_cart_updated_at')) {
        localStorage.setItem('rb_cart_updated_at', Date.now().toString());
      }
    } else {
      localStorage.removeItem('rb_cart_items');
      localStorage.removeItem('rb_cart_updated_at');
    }
  }, [items]);

  const dismissExpiredNotice = () => {
    setCartExpiredNotice(false);
  };

  const addToCart = (product, variety = null, plantSize = null, quantity = 1) => {
    const price = product.base_price > 0 ? product.base_price : product.price_min;
    const additional = variety?.additional_price || 0;
    const finalPrice = price + additional;

    // Setiap kali konsumen menambah item, stempel waktu diperbarui (reset timer 24 jam)
    localStorage.setItem('rb_cart_updated_at', Date.now().toString());

    setItems((prev) => {
      // Check if identical item already in cart
      const existingIdx = prev.findIndex(
        (it) => it.product_id === product.id && it.variety_name === (variety?.name || null) && it.plant_size === plantSize
      );

      if (existingIdx >= 0) {
        const copy = [...prev];
        const newQty = copy[existingIdx].quantity + quantity;
        copy[existingIdx].quantity = newQty;
        copy[existingIdx].subtotal = copy[existingIdx].price * newQty;
        return copy;
      }

      return [
        ...prev,
        {
          product_id: product.id,
          product_name: product.name,
          variety_id: variety?.id || null,
          variety_name: variety?.name || null,
          plant_size: plantSize || product.plant_size || 'Sedang',
          price: finalPrice,
          quantity: quantity,
          subtotal: finalPrice * quantity,
          image: product.primary_image?.image_path || '/images/products/durian.jpg',
        },
      ];
    });
  };

  const updateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      removeFromCart(index);
      return;
    }
    localStorage.setItem('rb_cart_updated_at', Date.now().toString());
    setItems((prev) => {
      if (!prev || !prev[index]) return prev;
      const copy = [...prev];
      if (!copy[index]) return prev;
      copy[index] = {
        ...copy[index],
        quantity: newQty,
        subtotal: (copy[index].price || 0) * newQty,
      };
      return copy;
    });
  };

  const removeFromCart = (index) => {
    setItems((prev) => {
      if (!prev || !prev[index]) return prev;
      const next = prev.filter((_, i) => i !== index);
      if (next.length > 0) {
        localStorage.setItem('rb_cart_updated_at', Date.now().toString());
      } else {
        localStorage.removeItem('rb_cart_items');
        localStorage.removeItem('rb_cart_updated_at');
      }
      return next;
    });
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('rb_cart_items');
    localStorage.removeItem('rb_cart_updated_at');
  };

  /**
   * Menyimpan pesanan baru ke riwayat lokal di HP pelanggan (hingga 5 pesanan terakhir)
   */
  const saveOrderToHistory = (order) => {
    if (!order || !order.order_number) return;

    const orderNo = order.order_number;
    setLastOrderNumber(orderNo);
    localStorage.setItem('rb_last_order_number', orderNo);

    setRecentOrders((prev) => {
      const filtered = prev.filter((o) => o.order_number !== orderNo);
      const newEntry = {
        order_number: orderNo,
        customer_name: order.customer_name || '',
        total_amount: order.total_amount || 0,
        status: order.status || 'pending',
        created_at: order.created_at || new Date().toISOString(),
      };
      const updated = [newEntry, ...filtered].slice(0, 5);
      localStorage.setItem('rb_recent_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const totalItems = items.reduce((sum, it) => sum + it.quantity, 0);
  const subtotal = items.reduce((sum, it) => sum + it.subtotal, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        cartExpiredNotice,
        dismissExpiredNotice,
        lastOrderNumber,
        recentOrders,
        saveOrderToHistory,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
