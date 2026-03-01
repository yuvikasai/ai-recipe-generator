// DOM Elements
const imageInput = document.getElementById('imageInput');
const uploadBox = document.querySelector('.upload-box');
const loadingSpinner = document.getElementById('loadingSpinner');
const resultsSection = document.getElementById('resultsSection');
const errorMessage = document.getElementById('errorMessage');
const previewImage = document.getElementById('previewImage');
const newRecipeBtn = document.getElementById('newRecipeBtn');
const printBtn = document.getElementById('printBtn');

// Track currently selected File for upload
let selectedFile = null;

// Sample recipe database (replace with real API call later)
const recipeDatabase = {
    'pizza': {
        confidence: 98,
        prepTime: '30 mins',
        cookTime: '15 mins',
        servings: '4 people',
        difficulty: 'Easy',
        ingredients: [
            '2 cups all-purpose flour',
            '1 cup warm water',
            '1 tbsp olive oil',
            '1 tsp salt',
            '1 tbsp yeast',
            '1 cup tomato sauce',
            '2 cups mozzarella cheese',
            'Toppings of your choice'
        ],
        instructions: [
            'Mix flour, water, olive oil, salt, and yeast in a bowl.',
            'Knead until a smooth dough forms.',
            'Let it rise for 1 hour in a warm place.',
            'Punch down dough and stretch into pizza shape.',
            'Spread tomato sauce evenly.',
            'Add cheese and toppings.',
            'Bake at 450°F (230°C) for 12-15 minutes until golden.'
        ],
        tips: [
            'Use room temperature water for better yeast activation',
            'Don\'t skip the rising time for fluffier crust',
            'Pre-heat your oven thoroughly',
            'Add fresh basil after baking for extra flavor'
        ]
    },
    'pasta': {
        confidence: 95,
        prepTime: '15 mins',
        cookTime: '20 mins',
        servings: '4 people',
        difficulty: 'Easy',
        ingredients: [
            '1 lb pasta',
            '4 cloves garlic, minced',
            '1/4 cup olive oil',
            '2 tbsp butter',
            '1/2 cup parmesan cheese',
            'Fresh parsley',
            'Salt and pepper to taste'
        ],
        instructions: [
            'Boil water in a large pot with salt.',
            'Add pasta and cook until al dente (8-10 minutes).',
            'Heat olive oil in a pan over medium heat.',
            'Sauté minced garlic until fragrant.',
            'Add butter and mix well.',
            'Drain pasta and add to the garlic sauce.',
            'Toss until well coated. Add parmesan cheese.',
            'Garnish with fresh parsley and serve.'
        ],
        tips: [
            'Reserve pasta water for adjusting sauce consistency',
            'Don\'t overcook pasta - al dente is best',
            'Use high-quality olive oil for better flavor',
            'Add red pepper flakes for a spicy kick'
        ]
    },
    'burger': {
        confidence: 96,
        prepTime: '10 mins',
        cookTime: '10 mins',
        servings: '1 person',
        difficulty: 'Easy',
        ingredients: [
            '1/4 lb ground beef',
            '1 burger bun',
            '1 slice cheese (optional)',
            '2 tomato slices',
            '2 lettuce leaves',
            '1 pickle slice',
            '1 tbsp mayonnaise',
            'Salt and pepper'
        ],
        instructions: [
            'Form ground beef into a patty about 1/2 inch thick.',
            'Season with salt and pepper on both sides.',
            'Heat a skillet or grill to medium-high.',
            'Cook patty for 3-4 minutes per side for medium doneness.',
            'Add cheese if desired and cover for 30 seconds.',
            'Toast the bun lightly.',
            'Assemble: bun, mayo, lettuce, tomato, patty, cheese, pickle.',
            'Serve immediately with your favorite toppings.'
        ],
        tips: [
            'Don\'t press down on the patty while cooking',
            'Let meat rest for 2 minutes after cooking',
            'Toast the bun for better texture',
            'Fresh ingredients make all the difference'
        ]
    },
    'salad': {
        confidence: 92,
        prepTime: '20 mins',
        cookTime: '0 mins',
        servings: '2 people',
        difficulty: 'Easy',
        ingredients: [
            '4 cups mixed greens',
            '1 cucumber, sliced',
            '2 tomatoes, diced',
            '1 red onion, thinly sliced',
            '1/2 cup cherry tomatoes',
            '1/4 cup olive oil',
            '2 tbsp balsamic vinegar',
            '1 tsp Dijon mustard',
            'Salt and pepper'
        ],
        instructions: [
            'Wash and dry all vegetables thoroughly.',
            'Chop greens into bite-sized pieces.',
            'Combine greens in a large bowl.',
            'Add cucumber, tomatoes, and red onion.',
            'In a separate bowl, whisk olive oil, vinegar, and mustard.',
            'Pour dressing over salad.',
            'Toss gently until all ingredients are coated.',
            'Serve immediately.'
        ],
        tips: [
            'Dress salad just before serving to avoid sogginess',
            'Use fresh, crisp vegetables',
            'Make dressing from scratch for better taste',
            'Add nuts or seeds for extra crunch'
        ]
    },
    'sushi': {
        confidence: 94,
        prepTime: '45 mins',
        cookTime: '20 mins',
        servings: '2 people',
        difficulty: 'Medium',
        ingredients: [
            '2 cups sushi rice',
            '3 cups water',
            '1/4 cup rice vinegar',
            '2 tbsp sugar',
            '1 tsp salt',
            '4 sheets nori (seaweed)',
            '1 avocado, sliced',
            '1 cucumber, julienned',
            '8 oz raw salmon or cooked shrimp',
            'Soy sauce, wasabi, pickled ginger'
        ],
        instructions: [
            'Rinse sushi rice under cold water until water runs clear.',
            'Cook rice with 3 cups water.',
            'Mix vinegar, sugar, and salt. Add to hot rice.',
            'Cool rice to room temperature.',
            'Place nori on bamboo mat, shiny side down.',
            'Spread thin layer of rice on nori.',
            'Add avocado, cucumber, and salmon in the center.',
            'Roll tightly using the mat, sealing edge with water.',
            'Slice with a wet, sharp knife.',
            'Serve with soy sauce, wasabi, and pickled ginger.'
        ],
        tips: [
            'Use proper sushi rice for best results',
            'Keep your hands and knife wet while working',
            'Roll tightly but not too tightly',
            'Use fresh, sushi-grade fish'
        ]
    }
};

// Event Listeners
imageInput.addEventListener('change', handleFileSelect);
uploadBox.addEventListener('dragover', handleDragOver);
uploadBox.addEventListener('dragleave', handleDragLeave);
uploadBox.addEventListener('drop', handleDrop);
newRecipeBtn.addEventListener('click', resetForm);
printBtn.addEventListener('click', printRecipe);

// Drag and Drop Handlers
function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadBox.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadBox.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadBox.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        imageInput.files = files;
        handleFileSelect({ target: { files } });
    }
}

// File Selection Handler
function handleFileSelect(e) {
    const files = e.target.files;
    if (files.length === 0) return;

    const file = files[0];
    selectedFile = file;

    // Validate file
    if (!file.type.startsWith('image/')) {
        showError('Please upload an image file.');
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showError('File size must be less than 10MB.');
        return;
    }

    // Read and display image
    const reader = new FileReader();
    reader.onload = function(e) {
        previewImage.src = e.target.result;
        recognizeFood(file);
    };
    reader.readAsDataURL(file);
}

// Recognize food by uploading to backend, fallback to local mock if unavailable
function recognizeFood(file) {
    hideError();
    loadingSpinner.classList.remove('hidden');
    resultsSection.classList.add('hidden');

    if (!file) {
        showError('No file selected for recognition.');
        return;
    }

    const formData = new FormData();
    formData.append('image', file);

    fetch('http://localhost:3000/api/recognize', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        const returnedRaw = data && data.food ? data.food.toString().toLowerCase().replace(/_/g, ' ').trim() : '';
        const confidence = data && data.confidence ? data.confidence : null;

        const mapped = mapLabelToRecipe(returnedRaw);

        if (mapped) {
            // show the mapped recipe name but include the raw label for transparency
            document.getElementById('recognizedFood').textContent = `${capitalizeFirst(mapped)}${(returnedRaw && returnedRaw !== mapped) ? ` (from "${returnedRaw}")` : ''}`;
            document.getElementById('confidence').textContent = confidence ? `Confidence: ${confidence}%` : 'Confidence: —';
            displayRecipe(mapped);
        } else {
            // No good mapping — inform the user and show a demo recipe
            document.getElementById('recognizedFood').textContent = returnedRaw ? capitalizeFirst(returnedRaw) : 'Unknown';
            document.getElementById('confidence').textContent = confidence ? `Confidence: ${confidence}%` : 'Confidence: —';
            showError('No exact recipe match found; showing a demo recipe instead.');
            const foods = Object.keys(recipeDatabase);
            const randomFood = foods[Math.floor(Math.random() * foods.length)];
            displayRecipe(randomFood);
        }
    })
    .catch(err => {
        console.error('Recognition request failed:', err);
        showError('Recognition service unavailable — using local demo.');
        const foods = Object.keys(recipeDatabase);
        const randomFood = foods[Math.floor(Math.random() * foods.length)];
        displayRecipe(randomFood);
    });
}

// Display Recipe
function displayRecipe(foodName) {
    const recipe = recipeDatabase[foodName];

    if (!recipe) {
        showError('Could not find recipe for this food. Please try another image.');
        loadingSpinner.classList.add('hidden');
        return;
    }

    // Populate recipe info
    document.getElementById('recipeTitle').textContent = capitalizeFirst(foodName);
    document.getElementById('prepTime').textContent = recipe.prepTime;
    document.getElementById('cookTime').textContent = recipe.cookTime;
    document.getElementById('servings').textContent = recipe.servings;
    document.getElementById('difficulty').textContent = recipe.difficulty;

    // Populate ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients
        .map(ing => `<li>${ing}</li>`)
        .join('');

    // Populate instructions
    const instructionsList = document.getElementById('instructionsList');
    instructionsList.innerHTML = recipe.instructions
        .map(inst => `<li>${inst}</li>`)
        .join('');

    // Populate tips
    const tipsList = document.getElementById('tipsList');
    tipsList.innerHTML = recipe.tips
        .map(tip => `<li>${tip}</li>`)
        .join('');

    // Show results
    loadingSpinner.classList.add('hidden');
    resultsSection.classList.remove('hidden');
}

// Utility Functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Map a raw label (from backend) to one of our recipeDatabase keys
function mapLabelToRecipe(label) {
    if (!label) return null;
    const clean = label.toString().toLowerCase();

    // direct match
    if (recipeDatabase[clean]) return clean;

    // substring match (e.g., "pepperoni pizza" -> "pizza")
    for (const key of Object.keys(recipeDatabase)) {
        if (clean.includes(key) || key.includes(clean)) return key;
    }

    // common synonyms / heuristics
    const synonyms = {
        'mac and cheese': 'pasta',
        'macaroni and cheese': 'pasta',
        'spaghetti': 'pasta',
        'lasagna': 'pasta',
        'pepperoni': 'pizza',
        'cheese pizza': 'pizza',
        'cheeseburger': 'burger',
        'hamburger': 'burger',
        'greens': 'salad',
        'sashimi': 'sushi',
        'nigiri': 'sushi'
    };

    for (const k in synonyms) {
        if (clean.includes(k)) return synonyms[k];
    }

    return null;
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    loadingSpinner.classList.add('hidden');
    resultsSection.classList.add('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}

function resetForm() {
    imageInput.value = '';
    previewImage.src = '';
    resultsSection.classList.add('hidden');
    loadingSpinner.classList.add('hidden');
    hideError();
}

function printRecipe() {
    window.print();
}

// Smooth scroll to results
function scrollToResults() {
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Modify displayRecipe to scroll after showing results
const originalDisplayRecipe = displayRecipe;
function displayRecipeWithScroll(foodName) {
    originalDisplayRecipe(foodName);
    setTimeout(scrollToResults, 100);
}
displayRecipe = displayRecipeWithScroll;
