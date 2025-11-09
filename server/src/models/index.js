const models = {};
const categories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Books" },
  { id: 3, name: "Clothing" },
  { id: 4, name: "Home & Kitchen" },
  { id: 5, name: "Sports & Outdoors" },
  { id: 6, name: "Toys & Games" },
  { id: 7, name: "Health & Beauty" },
  { id: 8, name: "Automotive" },
  { id: 9, name: "Office Supplies" },
  { id: 10, name: "Pet Supplies" },
];
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Bluetooth 5.3 over-ear headphones with noise cancellation.",
    price: 129.99,
    categoryId: 1, // Electronics
  },
  {
    id: 2,
    name: 'Smart LED TV 55"',
    description: "4K UHD Smart TV with HDR and built-in streaming apps.",
    price: 699.0,
    categoryId: 1,
  },
  {
    id: 3,
    name: "Cooking Pan Set",
    description: "Non-stick aluminum pan set with 5 pieces.",
    price: 89.5,
    categoryId: 4, // Home & Kitchen
  },
  {
    id: 4,
    name: "Running Shoes",
    description: "Lightweight breathable running shoes for men.",
    price: 59.9,
    categoryId: 5, // Sports & Outdoors
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches.",
    price: 79.99,
    categoryId: 9, // Office Supplies
  },
  {
    id: 6,
    name: "Facial Cleanser",
    description: "Gentle foaming face wash for daily use.",
    price: 14.99,
    categoryId: 7, // Health & Beauty
  },
  {
    id: 7,
    name: "Car Phone Mount",
    description: "360-degree adjustable mount for dashboard and windshield.",
    price: 18.5,
    categoryId: 8, // Automotive
  },
  {
    id: 8,
    name: "Action Figure Set",
    description: "Collectible superhero action figures, 6 pcs.",
    price: 35.0,
    categoryId: 6, // Toys & Games
  },
  {
    id: 9,
    name: "Novel - The Lost Horizon",
    description: "Bestselling adventure novel with paperback edition.",
    price: 12.75,
    categoryId: 2, // Books
  },
  {
    id: 10,
    name: "Cat Scratching Post",
    description: "Durable sisal rope scratching post for cats.",
    price: 25.49,
    categoryId: 10, // Pet Supplies
  },
];

models.categories = categories;
models.products = products;

module.exports = models;
