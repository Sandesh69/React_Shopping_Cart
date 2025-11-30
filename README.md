# Shopping List Application

A shopping list web application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.  
It allows users to add items, filter and sort the list, view a sales report in a popup, export data, and switch between light and dark themes.

---

## Live Demo

**Live Demo:** https://react-shopping-cart-ashen.vercel.app/

---

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Chart.js + react-chartjs-2
- react-infinite-scroll-component

---

##  Features

- Add shopping items with category, subcategory, quantity, price, and date
- Automatically calculates total price per item
- “New” label for recently added items
- Search by item name
- Filter by category and subcategory
- Sort by price, quantity, and date
- Infinite scroll in the items table
- Sales Report popup:
  - Total spending
  - Highest cost item
  - Average cost per item
  - Bar chart per item (dark/light theme aware)
- Export data as **CSV** or **JSON**
- Dark / Light theme toggle

---

## Getting Started (Local Setup)

```bash
# push your code on github
git init 
git add .
git commit -m "initial commit"
git remote add origin https://github.com/Sandesh69/React_Shopping_Cart.git
git push --set-upstream origin main

# install dependencies
npm install

# run dev server
npm run dev
