const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    description:
      "Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant design.",
  },
  {
    id: 3,
    name: "Laptop Stand",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    description:
      "Ergonomic aluminum laptop stand that improves posture and workspace organization. Adjustable height and angle.",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop",
    description:
      "RGB backlit mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
  },
  {
    id: 5,
    name: "USB-C Hub",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop connectivity.",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
  },
  {
    id: 7,
    name: "Monitor Stand",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    description:
      "Dual monitor stand with adjustable height and tilt. Frees up desk space and improves ergonomics.",
  },
  {
    id: 8,
    name: "Webcam HD",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop",
    description:
      "1080p HD webcam with auto-focus and built-in microphone. Ideal for video calls and streaming.",
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    description:
      "Portable waterproof Bluetooth speaker with 360° sound and 12-hour battery. Perfect for outdoor adventures.",
  },
  {
    id: 10,
    name: "Phone Case",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop",
    description:
      "Slim protective phone case with shock absorption and raised edges. Available in multiple colors.",
  },
  {
    id: 11,
    name: "Tablet Stand",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop",
    description:
      "Adjustable tablet stand for reading, watching, and video calls. Compatible with all tablet sizes.",
  },
  {
    id: 12,
    name: "Gaming Headset",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=500&fit=crop",
    description:
      "Professional gaming headset with 7.1 surround sound and crystal-clear microphone. RGB lighting included.",
  },
  {
    id: 13,
    name: "Power Bank",
    price: 44.99,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
    description:
      "20000mAh portable power bank with fast charging and dual USB ports. Charge multiple devices simultaneously.",
  },
  {
    id: 14,
    name: "Desk Lamp",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
    description:
      "LED desk lamp with adjustable brightness and color temperature. Eye-caring technology for long work sessions.",
  },
  {
    id: 15,
    name: "Cable Organizer",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500&h=500&fit=crop",
    description:
      "Cable management system to keep your workspace tidy. Includes clips, sleeves, and adhesive holders.",
  },
  {
    id: 16,
    name: "External SSD",
    price: 159.99,
    image:
      "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500&h=500&fit=crop",
    description:
      "1TB external SSD with ultra-fast transfer speeds. Compact and durable design for data on the go.",
  },
  {
    id: 17,
    name: "Ring Light",
    price: 69.99,
    image:
      "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=500&fit=crop",
    description:
      "Dimmable LED ring light with adjustable color temperature. Perfect for photography and video content.",
  },
  {
    id: 18,
    name: "Microphone USB",
    price: 119.99,
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&h=500&fit=crop",
    description:
      "Professional USB microphone with cardioid pattern. Ideal for podcasting, streaming, and voice recording.",
  },
  {
    id: 19,
    name: "Phone Holder",
    price: 15.99,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
    description:
      "Universal car phone holder with strong suction and 360° rotation. Safe and convenient hands-free mounting.",
  },
  {
    id: 20,
    name: "Laptop Bag",
    price: 54.99,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    description:
      "Durable laptop bag with padded compartment and multiple pockets. Water-resistant material with ergonomic straps.",
  },
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}