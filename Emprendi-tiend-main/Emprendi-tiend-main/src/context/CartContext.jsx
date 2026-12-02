"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { registrarEvento } from "@/lib/visitor";

const CartContext = createContext({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  totalCount: 0,
  totalPrice: 0,
});

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("productosEnCarrito");
      if (stored) {
        setCart(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error cargando carrito:", e);
    }
    setIsLoaded(true);
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    try {
      localStorage.setItem("productosEnCarrito", JSON.stringify(newCart));
    } catch (e) {}
  };

  const addToCart = (producto) => {
    const existingIndex = cart.findIndex(
      (item) => item.id === producto.id && item.negocioSlug === producto.slug
    );

    let updated;

    if (existingIndex > -1) {
      updated = cart.map((item, index) =>
        index === existingIndex
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );
    } else {
      updated = [
        ...cart,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          imagen: producto.imagen,
          cantidad: 1,
          negocioSlug: producto.slug,
        },
      ];
    }

    saveCart(updated);

    if (producto.slug) {
      registrarEvento(producto.slug, "carrito", producto.nombre);
    }
  };

  // 🔹 Modificado: Ahora recibe id y slug para eliminar con precisión
  const removeFromCart = (id, slug) => {
    const updated = cart.filter(
      (item) => !(item.id === id && item.negocioSlug === slug)
    );
    saveCart(updated);
  };

  // 🔹 Modificado: Ahora busca por id y slug en lugar del índice numérico
  const updateQuantity = (id, slug, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, slug);
      return;
    }
    const updated = cart.map((item) =>
      item.id === id && item.negocioSlug === slug
        ? { ...item, cantidad: quantity }
        : item
    );
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const totalCount = cart.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount: isLoaded ? totalCount : 0,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
