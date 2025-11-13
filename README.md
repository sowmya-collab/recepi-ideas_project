# 👨‍🍳 Recipe Ideas App

A simple and intuitive recipe finder application that helps you discover delicious recipes based on the ingredients you have available.

## 🚀 Features

- **Multi-Ingredient Search**: Enter multiple ingredients (comma-separated) to find recipes that use all of them
- **Smart Recipe Matching**: Automatically filters recipes that contain ALL your entered ingredients
- **Recipe Cards**: Beautiful, responsive recipe cards with images
- **Recipe Details**: Click any recipe to view full instructions, ingredients, and YouTube link
- **Error Handling**: Clear messages for no results or network issues
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Modern UI**: Built with Tailwind CSS for a polished, professional look

## 🛠️ Tech Stack

- **React** - Modern UI framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **TheMealDB API** - Free recipe API (no authentication required)

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎯 How to Use

### Single Ingredient Search
1. Enter one ingredient: `chicken`
2. Click "Search"
3. View all recipes containing that ingredient

### Multiple Ingredient Search (Smart Filtering)
1. Enter multiple ingredients separated by commas: `chicken, onion, garlic`
2. Click "Search" 
3. The app will:
   - Find recipes containing the first ingredient (chicken)
   - Check each recipe's full ingredient list
   - Show ONLY recipes that contain ALL your ingredients (chicken, onion, AND garlic)
4. View the matched recipes with your ingredient tags displayed
5. Click any recipe card to see full details, including:
   - Complete ingredients list with measurements
   - Step-by-step cooking instructions
   - Link to YouTube video (if available)

## 📱 Responsive Design

The app is fully responsive and works great on:
- 📱 Mobile phones (portrait and landscape)
- 📱 Tablets
- 💻 Desktop computers

## 🎨 Design Highlights

- Beautiful gradient background
- Smooth hover animations
- Professional color scheme (orange/yellow theme)
- Intuitive user interface
- Loading states and error handling
- Modal overlay for recipe details

## 🔗 API Information

This app uses [TheMealDB API](https://www.themealdb.com/api.php):
- **No API key required**
- **Free to use**
- **Endpoint**: `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`

## 📝 Project Structure

```
recipe-ideas-project/
├── src/
│   ├── components/
│   │   ├── RecipeFinder.jsx    # Main search component
│   │   ├── RecipeCard.jsx       # Recipe card display
│   │   └── RecipeDetails.jsx    # Recipe detail modal
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind CSS imports
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 💡 Future Enhancements

- Save favorite recipes
- Filter by category (vegetarian, dessert, etc.)
- Multiple ingredient search
- Print recipe option
- Share recipe links

---

Made with ❤️ and React

