src/
├── components/
│   ├── Header/          → Top header (title, search, user)
│   ├── Sidebar/         → Left navigation bar
│   ├── Product/
│   │   ├── ProductList.jsx
│   │   └── ProductCard.jsx
│   ├── Input/           → Reusable input component
│   ├── Button/          → Reusable button component
│   └── Checkbox/
│
├── Product/
│   ├── ProductCard.jsx
│   ├── ProductDetailCard.jsx
│   ├── ProductList.jsx
│   
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ProductListPage.jsx
│   └── ProductDetailPage.jsx
│   └── Home.jsx
│
├── hooks/
│   └── useFetch.js      → Custom data-fetch hook
│
├── styles/
│   └── components.css   → Non-tailwind shared styles
│
├── App.jsx              → Routing + protected routes
└── main.jsx             → Entry point
