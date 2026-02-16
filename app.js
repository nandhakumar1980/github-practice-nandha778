// Recipe Data Array
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 20,
        difficulty: "easy",
        description: "A quick and creamy pasta dish made with eggs, cheese, pancetta, and pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Thai Green Curry",
        time: 45,
        difficulty: "medium",
        description: "Aromatic and spicy coconut curry with fresh green chilies and basil.",
        category: "curry"
    },
    {
        id: 3,
        title: "Beef Wellington",
        time: 90,
        difficulty: "hard",
        description: "A tender steak coated in pâté and duxelles, wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetable salad with feta cheese, olives, and olive oil dressing.",
        category: "salad"
    },
    {
        id: 5,
        title: "Homemade Sourdough Bread",
        time: 180,
        difficulty: "hard",
        description: "Artisan bread with a crispy crust and soft, airy crumb.",
        category: "baking"
    },
    {
        id: 6,
        title: "Chicken Tikka Masala",
        time: 60,
        difficulty: "medium",
        description: "Roasted marinated chicken chunks in a spiced curry sauce.",
        category: "curry"
    },
    {
        id: 7,
        title: "Mushroom Risotto",
        time: 40,
        difficulty: "medium",
        description: "Creamy Italian rice dish cooked with broth and mixed forest mushrooms.",
        category: "rice"
    },
    {
        id: 8,
        title: "Chocolate Soufflé",
        time: 35,
        difficulty: "hard",
        description: "Light, airy, and decadent chocolate dessert served immediately.",
        category: "dessert"
    }
];

// Application State
let currentFilter = 'all';
let currentSort = 'name';

// DOM Selection
const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

// --- Functional Logic ---

/**
 * Filter Recipes (Pure Function)
 * Returns a new array of recipes based on the filter criteria.
 * Does NOT mutate the original array.
 */
const filterRecipes = (recipes, filter) => {
    if (filter === 'all') {
        return [...recipes]; // Return shallow copy
    }
    if (filter === 'quick') {
        return recipes.filter(recipe => recipe.time < 30);
    }
    // Filter by difficulty (easy, medium, hard)
    return recipes.filter(recipe => recipe.difficulty === filter);
};

/**
 * Sort Recipes (Pure Function)
 * Returns a new array of sorted recipes.
 * Does NOT mutate the provided array.
 */
const sortRecipes = (recipes, sort) => {
    const sorted = [...recipes]; // Create copy to sort

    if (sort === 'name') {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'time') {
        sorted.sort((a, b) => a.time - b.time);
    }

    return sorted;
};

// Create Recipe Card Function
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Render Recipes Function
const renderRecipes = (recipesToRender) => {
    if (recipesToRender.length === 0) {
        recipeContainer.innerHTML = '<p class="no-results">No recipes found matching your criteria.</p>';
        return;
    }

    const htmlString = recipesToRender
        .map(recipe => createRecipeCard(recipe))
        .join('');

    recipeContainer.innerHTML = htmlString;
};

// Update Display Function (Central Coordinator)
const updateDisplay = () => {
    // 1. Filter
    const filtered = filterRecipes(recipes, currentFilter);
    // 2. Sort
    const sorted = sortRecipes(filtered, currentSort);
    // 3. Render
    renderRecipes(sorted);
};

// --- Event Listeners ---

// Filter Buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update Active Class
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        // Update State
        currentFilter = e.target.dataset.filter;

        // Update UI
        updateDisplay();
    });
});

// Sort Buttons
sortButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update Active Class
        sortButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        // Update State
        currentSort = e.target.dataset.sort;

        // Update UI
        updateDisplay();
    });
});

// Initialize the App
updateDisplay();
