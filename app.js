(function () {
    // --- Recipe Data Array (Private) ---
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 20,
            difficulty: "easy",
            description: "A quick and creamy pasta dish made with eggs, cheese, pancetta, and pepper.",
            category: "pasta",
            ingredients: [
                "400g Spaghetti",
                "150g Pancetta or Guanciale",
                "100g Pecorino Romano cheese",
                "3 Large Eggs",
                "Freshly cracked black pepper"
            ],
            steps: [
                "Boil a large pot of salted water.",
                "Sauté the pancetta until crispy.",
                {
                    text: "Prepare the sauce:",
                    substeps: [
                        "Whisk eggs in a bowl.",
                        "Mix in grated cheese and pepper."
                    ]
                },
                "Cook pasta until al dente.",
                "Combine pasta with pancetta, remove from heat, and mix in the egg mixture quickly to create a creamy sauce."
            ]
        },
        {
            id: 2,
            title: "Thai Green Curry",
            time: 45,
            difficulty: "medium",
            description: "Aromatic and spicy coconut curry with fresh green chilies and basil.",
            category: "curry",
            ingredients: [
                "400g Chicken breast, sliced",
                "2 tbsp Green curry paste",
                "400ml Coconut milk",
                "1 Eggplant, cubed",
                "Handful of Thai basil"
            ],
            steps: [
                "Fry the curry paste in a little oil until fragrant.",
                "Add chicken and cook until sealed.",
                "Pour in coconut milk and bring to a simmer.",
                "Add vegetables and cook until tender.",
                "Serve with steamed jasmine rice."
            ]
        },
        {
            id: 3,
            title: "Beef Wellington",
            time: 90,
            difficulty: "hard",
            description: "A tender steak coated in pâté and duxelles, wrapped in puff pastry.",
            category: "meat",
            ingredients: [
                "1kg Beef fillet",
                "500g Puff pastry",
                "250g Mushrooms",
                "100g Pâté",
                "Parma ham slices"
            ],
            steps: [
                {
                    text: "Prepare the beef:",
                    substeps: [
                        "Sear the beef fillet on all sides.",
                        "Brush with English mustard while hot."
                    ]
                },
                {
                    text: "Prepare the filling:",
                    substeps: [
                        "Finely chop mushrooms and cook until dry (duxelles).",
                        "Mix with pâté if using."
                    ]
                },
                "Wrap the beef in parma ham and mushroom mixture.",
                "Wrap everything in puff pastry and chill.",
                "Bake at 200°C for 30-35 minutes until golden."
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetable salad with feta cheese, olives, and olive oil dressing.",
            category: "salad",
            ingredients: [
                "3 Tomatoes, chopped",
                "1 Cucumber, sliced",
                "1 Red onion, thinly sliced",
                "200g Feta cheese",
                "Kalamata olives",
                "Oregano & Olive oil"
            ],
            steps: [
                "Chop all vegetables into chunks.",
                "Place in a large bowl.",
                "Top with a block of feta cheese.",
                "Sprinkle with oregano and drizzle generously with olive oil."
            ]
        },
        {
            id: 5,
            title: "Homemade Sourdough Bread",
            time: 180,
            difficulty: "hard",
            description: "Artisan bread with a crispy crust and soft, airy crumb.",
            category: "baking",
            ingredients: [
                "500g Bread flour",
                "350g Water",
                "100g Active sourdough starter",
                "10g Salt"
            ],
            steps: [
                "Mix flour and water and let sit (autolyse) for 1 hour.",
                "Add starter and salt, then mix thoroughly.",
                {
                    text: "Bulk Fermentation:",
                    substeps: [
                        "Perform stretch and folds every 30 minutes for 2 hours.",
                        "Let rise until increased in volume by 50%."
                    ]
                },
                "Shape the dough and place in a banneton.",
                "Proof in the fridge overnight.",
                "Bake in a Dutch oven at 240°C for 45 minutes."
            ]
        },
        {
            id: 6,
            title: "Chicken Tikka Masala",
            time: 60,
            difficulty: "medium",
            description: "Roasted marinated chicken chunks in a spiced curry sauce.",
            category: "curry",
            ingredients: [
                "500g Chicken breast pieces",
                "1 cup Yogurt",
                "2 tbsp Tikka masala spice mix",
                "1 can Tomato puree",
                "100ml Cream"
            ],
            steps: [
                "Marinate chicken in yogurt and spices for at least 30 minutes.",
                "Grill chicken pieces until charred.",
                "Simmer tomato puree with more spices.",
                "Add cream and drilled chicken to the sauce.",
                "Simmer for 10 minutes and serve."
            ]
        },
        {
            id: 7,
            title: "Mushroom Risotto",
            time: 40,
            difficulty: "medium",
            description: "Creamy Italian rice dish cooked with broth and mixed forest mushrooms.",
            category: "rice",
            ingredients: [
                "300g Arborio rice",
                "1L Vegetable broth (hot)",
                "200g Mushrooms",
                "1 Onion, chopped",
                "50g Parmesan cheese",
                "White wine"
            ],
            steps: [
                "Sauté onion and mushrooms in butter.",
                "Add rice and toast for 1 minute.",
                "Deglaze with white wine.",
                {
                    text: "Cooking process:",
                    substeps: [
                        "Add hot broth one ladle at a time.",
                        "Stir constantly until liquid is absorbed before adding more."
                    ]
                },
                "Stir in parmesan and butter off the heat."
            ]
        },
        {
            id: 8,
            title: "Chocolate Soufflé",
            time: 35,
            difficulty: "hard",
            description: "Light, airy, and decadent chocolate dessert served immediately.",
            category: "dessert",
            ingredients: [
                "100g Dark chocolate",
                "3 Eggs, separated",
                "50g Sugar",
                "Butter for ramekins"
            ],
            steps: [
                "Melt chocolate and let cool slightly.",
                "Whisk egg yolks into the chocolate.",
                {
                    text: "Prepare egg whites:",
                    substeps: [
                        "Beat egg whites until soft peaks form.",
                        "Gradually add sugar and beat until glossy stiff peaks form."
                    ]
                },
                "Fold whites gently into chocolate mixture.",
                "Pour into buttered ramekins and bake at 190°C for 12-15 minutes."
            ]
        }
    ];

    // --- State (Private) ---
    let currentFilter = 'all';
    let currentSort = 'name';
    let searchQuery = '';
    let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];

    // --- DOM Selection ---
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');
    const searchInput = document.querySelector('#recipe-search');
    const recipeCounter = document.querySelector('#recipe-counter');

    // --- Helper Functions ---

    /**
     * Render Ingredients List
     */
    const renderIngredients = (ingredients) => {
        return `
            <ul class="ingredients-list">
                ${ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
        `;
    };

    /**
     * Recursive Function to Render Steps
     * Handles nested steps of any depth.
     */
    const renderSteps = (steps) => {
        return `
            <ol class="steps-list">
                ${steps.map(step => {
            if (typeof step === 'string') {
                return `<li>${step}</li>`;
            } else if (typeof step === 'object' && step.text) {
                return `
                            <li>
                                ${step.text}
                                ${step.substeps ? renderSteps(step.substeps) : ''}
                            </li>
                        `;
            }
            return '';
        }).join('')}
            </ol>
        `;
    };

    /**
     * Filter Recipes (Pure Function)
     */
    const filterRecipes = (recipes, filter) => {
        let result = [...recipes];

        // Apply Search Filter First
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(r =>
                r.title.toLowerCase().includes(query) ||
                r.ingredients.some(ing => ing.toLowerCase().includes(query))
            );
        }

        // Apply Category/Difficulty Filter
        if (filter === 'all') return result;
        if (filter === 'quick') return result.filter(r => r.time < 30);
        if (filter === 'favorites') return result.filter(r => favorites.includes(r.id));
        return result.filter(r => r.difficulty === filter);
    };

    /**
     * Sort Recipes (Pure Function)
     */
    const sortRecipes = (recipes, sort) => {
        const sorted = [...recipes];
        if (sort === 'name') sorted.sort((a, b) => a.title.localeCompare(b.title));
        else if (sort === 'time') sorted.sort((a, b) => a.time - b.time);
        return sorted;
    };

    /**
     * Create Recipe Card HTML
     */
    const createRecipeCard = (recipe) => {
        const isFavorite = favorites.includes(recipe.id);
        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <button class="fav-btn ${isFavorite ? 'active' : ''}" data-action="favorite" data-id="${recipe.id}" title="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
                    ${isFavorite ? '❤️' : '🤍'}
                </button>
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <p>${recipe.description}</p>
                
                <div class="card-actions">
                    <button class="toggle-btn" data-action="ingredients" data-id="${recipe.id}">Ingredients</button>
                    <button class="toggle-btn" data-action="steps" data-id="${recipe.id}">Steps</button>
                </div>

                <div class="recipe-details hidden" id="ingredients-${recipe.id}">
                    <h4>Ingredients:</h4>
                    ${renderIngredients(recipe.ingredients)}
                </div>

                <div class="recipe-details hidden" id="steps-${recipe.id}">
                    <h4>Instructions:</h4>
                    ${renderSteps(recipe.steps)}
                </div>
            </div>
        `;
    };

    /**
     * Render Recipes to DOM
     */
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

    /**
     * Update Display (Central Coordinator)
     */
    const updateDisplay = () => {
        const filtered = filterRecipes(recipes, currentFilter);
        const sorted = sortRecipes(filtered, currentSort);

        // Update Counter
        recipeCounter.textContent = `Showing ${sorted.length} of ${recipes.length} recipes`;

        renderRecipes(sorted);
    };

    /**
     * Debounce Function
     */
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    /**
     * Handle Card Actions (Event Delegation)
     */
    const handleCardAction = (event) => {
        const btn = event.target.closest('button');
        if (!btn) return;

        const action = btn.dataset.action;
        const id = parseInt(btn.dataset.id);

        if (action === 'favorite') {
            const index = favorites.indexOf(id);
            if (index > -1) {
                favorites.splice(index, 1);
                btn.classList.remove('active');
                btn.innerHTML = '🤍';
            } else {
                favorites.push(id);
                btn.classList.add('active');
                btn.innerHTML = '❤️';
            }
            localStorage.setItem('recipeFavorites', JSON.stringify(favorites));

            // If we are in "favorites" filter, we should refresh the list
            if (currentFilter === 'favorites') {
                updateDisplay();
            }
            return;
        }

        if (action === 'ingredients' || action === 'steps') {
            const targetId = `${action}-${id}`;
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.classList.toggle('hidden');
                btn.classList.toggle('active');
            }
        }
    };

    /**
     * Initialize Application
     */
    const init = () => {
        // Filter Listeners
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentFilter = e.target.dataset.filter;
                updateDisplay();
            });
        });

        // Sort Listeners
        sortButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                sortButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentSort = e.target.dataset.sort;
                updateDisplay();
            });
        });

        // Search Listener
        const debouncedSearch = debounce((e) => {
            searchQuery = e.target.value;
            updateDisplay();
        }, 300);

        searchInput.addEventListener('input', debouncedSearch);

        // Card Action Delegation
        recipeContainer.addEventListener('click', handleCardAction);

        // Initial Render
        updateDisplay();
    };

    // Run Init
    init();
})();
