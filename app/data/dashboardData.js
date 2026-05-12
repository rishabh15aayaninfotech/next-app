export const sidebarSections = [
  {
    title: "Main menu",
    items: [
      { icon: "bi-house-door-fill", label: "Dashboard", href: "/dashboard" },
      { icon: "bi-cart3", label: "Order Management", href: "/order-management" },
      { icon: "bi-people", label: "Vendor Management" },
      { icon: "bi-person-gear", label: "User Management" },
      { icon: "bi-handbag", label: "Partner Shop Management" },
      { icon: "bi-credit-card-2-front", label: "Payment & Commission" },
      { icon: "bi-megaphone", label: "Promotion & Marketing" },
      { icon: "bi-collection-play", label: "Content & Media" },
      { icon: "bi-headset", label: "Support Ticket" },
      { icon: "bi-chat-square-quote", label: "Review & Feedback" },
      { icon: "bi-tags", label: "Loyalty & Referral" },
      { icon: "bi-diagram-3", label: "Affiliate Program" },
    ],
  },
  {
    title: "Product",
    items: [
      { icon: "bi-plus-circle", label: "Add Products" },
      { icon: "bi-image", label: "Product Media" },
      { icon: "bi-box-seam", label: "Product List" },
      { icon: "bi-star", label: "Product Reviews" },
    ],
  },
  {
    title: "Admin",
    items: [
      { icon: "bi-person-circle", label: "Admin role" },
      { icon: "bi-gear", label: "Control Authority" },
    ],
  },
];

export const statCards = [
  {
    title: "Total Sales",
    period: "Last 7 days",
    mainValue: "$350K",
    suffix: "Sales",
    change: "+10.4%",
    changeDirection: "up",
    previousLabel: "Previous 7days",
    previousValue: "($235)",
  },
  {
    title: "Total Orders",
    period: "Last 7 days",
    mainValue: "10.7K",
    suffix: "order",
    change: "+14.4%",
    changeDirection: "up",
    previousLabel: "Previous 7days",
    previousValue: "(7.6k)",
  },
  {
    title: "Pending & Canceled",
    period: "Last 7 days",
    split: true,
    pending: { value: "509", sub: "user 204" },
    canceled: { value: "94", change: "-14.4%" },
  },
];

export const activityBars = [
  79, 42, 48, 26, 68, 60, 38, 73, 17, 34, 56, 22, 64, 10, 44, 54, 23, 70, 31,
  48, 61, 35, 83, 47, 22, 58, 81,
];

export const countries = [
  { flag: "us", label: "US", region: "Canada", sales: "30k", change: "+25.8%", trend: "up", width: "72%" },
  { flag: "br", label: "Brazil", region: "Brazil", sales: "30k", change: "-15.8%", trend: "down", width: "42%" },
  { flag: "au", label: "Australia", region: "Australia", sales: "25k", change: "+35.8%", trend: "up", width: "82%" },
];

export const transactions = [
  { no: "1.", customer: "#6545", date: "01 Oct | 11:29 am", status: "Paid", amount: "$64", tone: "success" },
  { no: "2.", customer: "#5412", date: "01 Oct | 11:29 am", status: "Pending", amount: "$557", tone: "warning" },
  { no: "3.", customer: "#6622", date: "01 Oct | 11:29 am", status: "Paid", amount: "$156", tone: "success" },
  { no: "4.", customer: "#6462", date: "01 Oct | 11:29 am", status: "Paid", amount: "$265", tone: "success" },
  { no: "5.", customer: "#6462", date: "01 Oct | 11:29 am", status: "Paid", amount: "$265", tone: "success" },
];

export const alerts = [
  {
    icon: "bi-exclamation-triangle-fill",
    color: "danger",
    title: "12 Low Stock Item",
    description: 'Inventory below threshold in "Electronics".',
    action: "Restock Now",
  },
  {
    icon: "bi-bag-x-fill",
    color: "warning",
    title: "5 Pending Returns",
    description: "Required manual review for refund.",
    action: "Review All",
  },
  {
    icon: "bi-truck",
    color: "primary",
    title: "28 orders Pending",
    description: "Ready to be dispatched by end of day.",
    action: "Go to Orders",
  },
  {
    icon: "bi-lightbulb-fill",
    color: "success",
    title: "12 Low Stock Item",
    description: 'Inventory below threshold in "Electronics".',
    action: "View Insight",
  },
];

export const products = [
  { name: "Apple iPhone 13", icon: "phone", orders: "104", status: "Stock", tone: "success", price: "$999.00" },
  { name: "Nike Air Jordan", icon: "shoe", orders: "56", status: "Stock out", tone: "danger", price: "$999.00" },
  { name: "T-shirt", icon: "shirt", orders: "266", status: "Stock", tone: "success", price: "$999.00" },
  { name: "Cross Bag", icon: "bag", orders: "506", status: "Stock", tone: "success", price: "$999.00" },
];

export const topCategories = [
  { title: "Electronic", icon: "bi-display" },
  { title: "Fashion", icon: "bi-bag-heart" },
  { title: "Home", icon: "bi-house" },
];

export const vendors = [
  { image: "vendor-a", name: "Vendor Name", category: "Category" },
  { image: "vendor-b", name: "Vendor Name", category: "Category" },
  { image: "vendor-c", name: "Vendor Name", category: "Category" },
];

export const orderStats = [
  { title: "Total Orders", value: "1,240", change: "+14.4%", tone: "up" },
  { title: "New Orders", value: "240", change: "+20%", tone: "up" },
  { title: "Completed Orders", value: "960", change: "85%", tone: "up" },
  { title: "Canceled Orders", value: "87", change: "-5%", tone: "down" },
];

export const orderTabs = [
  { label: "All order (240)", active: true },
  { label: "Completed" },
  { label: "Pending" },
  { label: "Canceled" },
];

export const orderRows = [
  {
    id: 1,
    orderId: "#ORD0001",
    product: "Wireless Bluetooth Headphones",
    productIcon: "headphones",
    date: "01-01-2026",
    price: "49.99",
    payment: "Paid",
    paymentTone: "success",
    status: "Delivered",
    statusTone: "success",
    statusIcon: "bi-truck",
  },
  {
    id: 2,
    orderId: "#ORD0002",
    product: "Men's T-Shirt",
    productIcon: "shirt",
    date: "01-01-2026",
    price: "14.99",
    payment: "Unpaid",
    paymentTone: "danger",
    status: "Pending",
    statusTone: "warning",
    statusIcon: "bi-truck",
  },
  {
    id: 3,
    orderId: "#ORD0003",
    product: "Men's Leather Wallet",
    productIcon: "wallet",
    date: "01-01-2026",
    price: "49.99",
    payment: "Paid",
    paymentTone: "success",
    status: "Delivered",
    statusTone: "success",
    statusIcon: "bi-truck",
  },
  {
    id: 4,
    orderId: "#ORD0004",
    product: "Memory Foam Pillow",
    productIcon: "pillow",
    date: "01-01-2026",
    price: "39.99",
    payment: "Paid",
    paymentTone: "success",
    status: "Shipped",
    statusTone: "dark",
    statusIcon: "bi-truck",
  },
  {
    id: 5,
    orderId: "#ORD0005",
    product: "Adjustable Dumbbells",
    productIcon: "dumbbells",
    date: "01-01-2026",
    price: "14.99",
    payment: "Unpaid",
    paymentTone: "danger",
    status: "Pending",
    statusTone: "warning",
    statusIcon: "bi-truck",
  },
  {
    id: 6,
    orderId: "#ORD0006",
    product: "Coffee Maker",
    productIcon: "coffee",
    date: "01-01-2026",
    price: "79.99",
    payment: "Unpaid",
    paymentTone: "danger",
    status: "Cancelled",
    statusTone: "danger",
    statusIcon: "bi-truck",
  },
  {
    id: 7,
    orderId: "#ORD0007",
    product: "Casual Baseball Cap",
    productIcon: "cap",
    date: "01-01-2026",
    price: "49.99",
    payment: "Paid",
    paymentTone: "success",
    status: "Delivered",
    statusTone: "success",
    statusIcon: "bi-truck",
  },
  {
    id: 8,
    orderId: "#ORD0008",
    product: "Full HD Webcam",
    productIcon: "webcam",
    date: "01-01-2026",
    price: "39.99",
    payment: "Paid",
    paymentTone: "success",
    status: "Delivered",
    statusTone: "success",
    statusIcon: "bi-truck",
  },
  {
    id: 9,
    orderId: "#ORD0009",
    product: "Smart LED Color Bulb",
    productIcon: "bulb",
    date: "01-01-2026",
    price: "79.99",
    payment: "Unpaid",
    paymentTone: "danger",
    status: "Delivered",
    statusTone: "success",
    statusIcon: "bi-truck",
  },
  {
    id: 10,
    orderId: "#ORD0010",
    product: "Men's T-Shirt",
    productIcon: "shirt",
    date: "01-01-2026",
    price: "14.99",
    payment: "Unpaid",
    paymentTone: "danger",
    status: "Delivered",
    statusTone: "success",
    statusIcon: "bi-truck",
  },
];
