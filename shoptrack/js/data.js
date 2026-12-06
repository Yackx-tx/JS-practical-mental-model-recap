var products = [
  {
    id: "P001",
    name: "Wireless Mouse",
    category: "accessories",
    price: 15000,
    stock: 25,
    tags: ["wireless", "usb"],
  },
  {
    id: "P002",
    name: "Mechanical Keyboard",
    category: "accessories",
    price: 65000,
    stock: 10,
    tags: ["rgb", "usb"],
  },
  {
    id: "P003",
    name: "27 inch Monitor",
    category: "displays",
    price: 280000,
    stock: 4,
    tags: ["hdmi", "4k"],
  },
  {
    id: "P004",
    name: "USB-C Hub",
    category: "accessories",
    price: 32000,
    stock: 0,
    tags: ["usb-c", "hdmi"],
  },
  {
    id: "P005",
    name: "Laptop Stand",
    category: "furniture",
    price: 22000,
    stock: 15,
    tags: [],
  },
  {
    id: "P006",
    name: "Webcam 1080p",
    category: "accessories",
    price: 45000,
    stock: 7,
    tags: ["usb", "hd"],
  },
  {
    id: "P007",
    name: "Gaming Chair",
    category: "furniture",
    price: 350000,
    stock: 2,
    tags: ["ergonomic"],
  },
  {
    id: "P008",
    name: "Noise Cancelling Headphones",
    category: "audio",
    price: 120000,
    stock: 6,
    tags: ["wireless", "bluetooth"],
  },
];

var customers = [
  {
    id: "C001",
    name: "Aline Uwase",
    email: "aline@example.com",
    tier: "gold",
    address: { city: "Kigali", district: "Gasabo" },
  },
  {
    id: "C002",
    name: "Eric Mugisha",
    email: "eric@example.com",
    tier: "silver",
    address: { city: "Kigali", district: "Kicukiro" },
  },
  {
    id: "C003",
    name: "Diane Ishimwe",
    email: "  diane@example.com ",
    tier: "bronze",
    address: { city: "Musanze" },
  },
  {
    id: "C004",
    name: "Patrick Niyonzima",
    email: "PATRICK@EXAMPLE.COM",
    tier: "gold",
  },
];

var orders = [
  {
    id: "O001",
    customerId: "C001",
    date: "2026-11-02",
    status: "delivered",
    items: [
      { productId: "P001", qty: 2 },
      { productId: "P005", qty: 1 },
    ],
  },
  {
    id: "O002",
    customerId: "C002",
    date: "2026-11-05",
    status: "shipped",
    items: [{ productId: "P003", qty: 1 }],
  },
  {
    id: "O003",
    customerId: "C001",
    date: "2026-11-10",
    status: "pending",
    items: [
      { productId: "P008", qty: 1 },
      { productId: "P001", qty: 1 },
    ],
  },
  {
    id: "O004",
    customerId: "C003",
    date: "2026-11-18",
    status: "cancelled",
    items: [{ productId: "P007", qty: 1 }],
  },
  {
    id: "O005",
    customerId: "C004",
    date: "2026-11-25",
    status: "delivered",
    items: [
      { productId: "P002", qty: 1 },
      { productId: "P006", qty: 2 },
    ],
  },
];
