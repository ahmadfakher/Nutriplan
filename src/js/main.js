const mealRegion = document.querySelector("#search-filters-section div + div:last-child");
const recipeGrid = document.querySelector("#recipes-grid");
const mealType = document.querySelector("#categories-grid");
const baseURL = 'https://nutriplan-api.vercel.app/api';

class HandleData {

    showMainLoader() {
        document.querySelector("#app-loading-overlay").classList.remove("loading");
        document.querySelector("#app-loading-overlay").style.display = "flex";

    }

    hideMainLoader() {
        document.querySelector("#app-loading-overlay").classList.add("loading");
        document.querySelector("#app-loading-overlay").style.display = "none";
    }

    showPartialLoader(section) {
        const div = document.createElement("div");
        div.className = "absolute top-0 left-0 right-0 h-screen flex items-center justify-center bg-white";
        div.id = "partial-loader";
        div.innerHTML = `
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        `;
        section.classList.add("relative");
        section.appendChild(div);
    }

    hidePartialLoader() {
        document.querySelector("#partial-loader")?.remove();
    }

    async getData(route, returnValue, options) {
        try {
            const data = await fetch(`${baseURL}${route}`, options);
            const dataJson = await data.json();
            if (returnValue === "all") return dataJson;
            else {
                return dataJson.results ? dataJson.results : dataJson.result;
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    async displayRecipe(route, { data, search }) {
        try {
            this.showPartialLoader(recipeGrid);
            const recipes = await this.getData(route);
            let blackbox = "";
            document.querySelector("#recipes-count").innerHTML = `showing ${recipes.length} ${data ? data : ""} recipes ${search ? `for "${search}"` : ""}`;
            recipes.forEach(element => {
                blackbox += `
            <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="${element.id}">
                <div class="relative h-48 overflow-hidden">
                    <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${element.thumbnail}" alt="${element.name}" loading="lazy">
                    <div class="absolute bottom-3 left-3 flex gap-2">
                    <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${element.category}
                    </span>
                    <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${element.area}
                    </span>
                    </div>
                </div>
                <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                    ${element.name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    Delicious recipe to try!
                    </p>
                    <div class="flex items-center justify-between text-xs">
                    <span class="font-semibold text-gray-900">
                        <i class="mr-1 text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-utensils" data-prefix="fas" data-icon="utensils" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"></path></svg></i>
                        ${element.category}
                    </span>
                    <span class="font-semibold text-gray-500">
                        <i class="mr-1 text-blue-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" data-prefix="fas" data-icon="globe" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M351.9 280l-190.9 0c2.9 64.5 17.2 123.9 37.5 167.4 11.4 24.5 23.7 41.8 35.1 52.4 11.2 10.5 18.9 12.2 22.9 12.2s11.7-1.7 22.9-12.2c11.4-10.6 23.7-28 35.1-52.4 20.3-43.5 34.6-102.9 37.5-167.4zM160.9 232l190.9 0C349 167.5 334.7 108.1 314.4 64.6 303 40.2 290.7 22.8 279.3 12.2 268.1 1.7 260.4 0 256.4 0s-11.7 1.7-22.9 12.2c-11.4 10.6-23.7 28-35.1 52.4-20.3 43.5-34.6 102.9-37.5 167.4zm-48 0C116.4 146.4 138.5 66.9 170.8 14.7 78.7 47.3 10.9 131.2 1.5 232l111.4 0zM1.5 280c9.4 100.8 77.2 184.7 169.3 217.3-32.3-52.2-54.4-131.7-57.9-217.3L1.5 280zm398.4 0c-3.5 85.6-25.6 165.1-57.9 217.3 92.1-32.7 159.9-116.5 169.3-217.3l-111.4 0zm111.4-48C501.9 131.2 434.1 47.3 342 14.7 374.3 66.9 396.4 146.4 399.9 232l111.4 0z"></path></svg></i>
                        ${element.area}
                    </span>
                    </div>
                </div>
            </div>
            `;
            });
            recipeGrid.innerHTML = blackbox;
            recipeGrid.querySelectorAll(".recipe-card").forEach(recipe => {
                recipe.addEventListener("click", async () => {
                    const data = recipe.dataset.mealId;
                    const getRecipeDetails = await this.getData(`/meals/${data}`);
                    this.showRecipeSection(getRecipeDetails);
                    document.querySelector("#back-to-meals-btn").addEventListener("click", () => {
                        this.showMainSection();
                    });
                });
            });
            this.hidePartialLoader();
        }
        catch (error) {
            recipeGrid.innerHTML = `
            <div class="flex flex-col items-center justify-center py-12 text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                </div>
                <p class="text-gray-500 text-lg">No recipes found</p>
                <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
            </div>
            `;
            this.hidePartialLoader();
        }
    }

    async displayAreas(route) {
        try {
            this.showMainLoader();
            const areas = await this.getData(route);
            let blackbox = `
        <button class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all" data-area>
            All Cuisines
        </button>
        `;
            for (let i = 0; i < 10; i++) {
                blackbox += `
            <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="${areas[i].name}">
                ${areas[i].name}
            </button>
            `;
            }
            mealRegion.innerHTML = blackbox;
            mealRegion.querySelectorAll("button").forEach(button => {
                button.addEventListener("click", () => {
                    const data = button.dataset.area;
                    mealRegion.querySelectorAll("button").forEach(btn => {
                        btn.classList.remove("bg-emerald-600", "text-white", "hover:bg-emerald-700");
                        btn.classList.add("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
                    });
                    button.classList.remove("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
                    button.classList.add("bg-emerald-600", "text-white", "hover:bg-emerald-700");
                    !data ? this.displayRecipe('/meals/random?count=25') :
                        this.displayRecipe(`/meals/filter?area=${data}&page=1&limit=25`);
                });
            });
            this.hideMainLoader();
        }
        catch (error) {
            mealRegion.innerHTML = `
            <p>try reloading</p>
            `;
            this.hideMainLoader();
        }
    }

    async displayTypes(route) {
        try {
            this.showPartialLoader(mealType);
            const types = await this.getData(route);
            const graphics = {
                Beef: {
                    background: "from-red-50 to-rose-50",
                    border: "border-red-200 hover:border-red-400",
                    iconBg: "from-red-400 to-rose-500",
                    text: "text-red-600",
                    icon: "fa-drumstick-bite"
                },
                Chicken: {
                    background: "from-amber-50 to-orange-50",
                    border: "border-amber-200 hover:border-amber-400",
                    iconBg: "from-amber-400 to-orange-500",
                    text: "text-amber-600",
                    icon: "fa-drumstick-bite"
                },
                Dessert: {
                    background: "from-pink-50 to-rose-50",
                    border: "border-pink-200 hover:border-pink-400",
                    iconBg: "from-pink-400 to-rose-500",
                    text: "text-pink-600",
                    icon: "fa-cake-candles"
                },
                Lamb: {
                    background: "from-orange-50 to-amber-50",
                    border: "border-orange-200 hover:border-orange-400",
                    iconBg: "from-orange-400 to-amber-500",
                    text: "text-orange-600",
                    icon: "fa-drumstick-bite"
                },
                Miscellaneous: {
                    background: "from-slate-50 to-gray-50",
                    border: "border-slate-200 hover:border-slate-400",
                    iconBg: "from-slate-400 to-gray-500",
                    text: "text-slate-600",
                    icon: "fa-bowl-rice"
                },
                Pasta: {
                    background: "from-yellow-50 to-amber-50",
                    border: "border-yellow-200 hover:border-yellow-400",
                    iconBg: "from-yellow-400 to-amber-500",
                    text: "text-yellow-600",
                    icon: "fa-bowl-food"
                },
                Pork: {
                    background: "from-rose-50 to-red-50",
                    border: "border-rose-200 hover:border-rose-400",
                    iconBg: "from-rose-400 to-red-500",
                    text: "text-rose-600",
                    icon: "fa-bacon"
                },
                Seafood: {
                    background: "from-cyan-50 to-blue-50",
                    border: "border-cyan-200 hover:border-cyan-400",
                    iconBg: "from-cyan-400 to-blue-500",
                    text: "text-cyan-600",
                    icon: "fa-fish"
                },
                Side: {
                    background: "from-green-50 to-emerald-50",
                    border: "border-green-200 hover:border-green-400",
                    iconBg: "from-green-400 to-emerald-500",
                    text: "text-green-600",
                    icon: "fa-plate-wheat"
                },
                Starter: {
                    background: "from-teal-50 to-cyan-50",
                    border: "border-teal-200 hover:border-teal-400",
                    iconBg: "from-teal-400 to-cyan-500",
                    text: "text-teal-600",
                    icon: "fa-utensils"
                },
                Vegan: {
                    background: "from-emerald-50 to-green-50",
                    border: "border-emerald-200 hover:border-emerald-400",
                    iconBg: "from-emerald-400 to-green-500",
                    text: "text-emerald-600",
                    icon: "fa-leaf"
                },
                Vegetarian: {
                    background: "from-lime-50 to-green-50",
                    border: "border-lime-200 hover:border-lime-400",
                    iconBg: "from-lime-400 to-green-500",
                    text: "text-lime-600",
                    icon: "fa-seedling"
                },
                Breakfast: {
                    background: "from-amber-50 to-orange-50",
                    border: "border-amber-200 hover:border-amber-400",
                    iconBg: "from-amber-400 to-orange-500",
                    text: "text-amber-600",
                    icon: "fa-mug-hot"
                },
                Goat: {
                    background: "from-stone-50 to-amber-50",
                    border: "border-stone-200 hover:border-stone-400",
                    iconBg: "from-stone-400 to-amber-500",
                    text: "text-stone-600",
                    icon: "fa-drumstick-bite"
                }
            };
            let blackbox = "";
            for (let i = 0; i < 12; i++) {
                blackbox += `
            <div
                class="category-card bg-gradient-to-br ${graphics[types[i].name].background} rounded-xl p-3 border ${graphics[types[i].name].border} hover:shadow-md cursor-pointer transition-all group"
                data-category="${types[i].name}"
            >
                <div class="flex items-center gap-2.5">
                <div
                    class="text-white w-9 h-9 bg-gradient-to-br ${graphics[types[i].name].iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                    <i class="fa-solid ${graphics[types[i].name].icon}"></i>
                </div>
                <div>
                    <h3 class="text-sm font-bold text-gray-900">${types[i].name}</h3>
                </div>
                </div>
            </div>
            `;
            }
            mealType.innerHTML = blackbox;
            mealType.querySelectorAll(".category-card").forEach(card => {
                card.addEventListener("click", () => {
                    const data = card.dataset.category;
                    this.displayRecipe(`/meals/filter?category=${data}&page=1&limit=25`, { data: data });
                });
            });
            this.hidePartialLoader();
        }
        catch (error) {
            mealType.innerHTML = `
            <p>try reloading</p>
            `;
            this.hidePartialLoader();
        }
    }

    searchData(search) {
        this.displayRecipe(`/meals/search?q=${search}&page=1&limit=25`, { search: search });
    }

    showSections() {
        this.showMainLoader();
        document.querySelectorAll("ul li").forEach(li => {
            li.addEventListener("click", () => {
                document.querySelectorAll("ul li").forEach(liElements => {
                    liElements.querySelector("a").classList.remove("bg-emerald-50", "text-emerald-700");
                    liElements.querySelector("a").classList.add("text-gray-600", "hover:bg-gray-50");
                });
                li.querySelector("a").classList.add("bg-emerald-50", "text-emerald-700");
                li.querySelector("a").classList.remove("text-gray-600", "hover:bg-gray-50");
                if (li.querySelector("a span").textContent === "Meals & Recipes") {
                    this.showMainSection();
                }
                else if (li.querySelector("a span").textContent === "Product Scanner") {
                    document.querySelectorAll("#main-content section").forEach(section => {
                        section.classList.add("hidden");
                    });
                    document.querySelector("#product-search-input").value = "";
                    document.querySelector("#barcode-input").value = "";
                    document.querySelector("#products-section").classList.remove("hidden");
                }
                else if (li.querySelector("a span").textContent === "Food Log") {
                    document.querySelectorAll("#main-content section").forEach(section => {
                        section.classList.add("hidden");
                    });
                    document.querySelector("#foodlog-section").classList.remove("hidden");
                    this.displayLogged();
                }
            });
        });
        this.hideMainLoader();
    }

    async showRecipeSection(data) {
        this.showMainLoader();
        try {
            let ingredients = [];
            data.ingredients.forEach((ingredient) => {
                ingredients.push(`${ingredient.measure ? `${ingredient.measure} ` : ""} ${ingredient.ingredient}`);
            });
            const nutritionFacts = await this.getData("/nutrition/analyze", "all", {
                method: 'POST',
                headers: {
                    'x-api-key': 'IKaNbVtWv0Sh2JaWHcFfSYRUzLBIEWWhUxEROSlG',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "title": data.name,
                    "ingredients": ingredients
                })
            });

            document.querySelector("#meal-details #hero-section").innerHTML = `
        <div class="relative h-80 md:h-96">
            <img
            src="${data.thumbnail}"
            alt="${data.name}"
            class="w-full h-full object-cover"
            />
            <div
            class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
            ></div>
            <div class="absolute bottom-0 left-0 right-0 p-8">
            <div class="flex items-center gap-3 mb-3">
                <span
                class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                >${data.category}</span
                >
                <span
                class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                >${data.area}</span
                >
                ${data.tags ? data.tags.map(tag => `<span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >${tag}</span>`).toString().replaceAll(",", "") : ""}
            </div>
            <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                ${data.name}
            </h1>
            <div class="flex items-center gap-6 text-white/90">
                <span class="flex items-center gap-2">
                <i class="fa-solid fa-clock"></i>
                <span>30 min</span>
                </span>
                <span class="flex items-center gap-2">
                <i class="fa-solid fa-utensils"></i>
                <span id="hero-servings">${nutritionFacts.data.servings} servings</span>
                </span>
                <span class="flex items-center gap-2">
                <i class="fa-solid fa-fire"></i>
                <span id="hero-calories">${nutritionFacts.data.perServing.calories} cal/serving</span>
                </span>
            </div>
            </div>
        </div>
        `;
            document.querySelector("#meal-details #main-content-grid").innerHTML = `
        <!-- Left Column - Ingredients & Instructions -->
        <div class="lg:col-span-2 space-y-8">
            <!-- Ingredients -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2
                class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
                <i class="fa-solid fa-list-check text-emerald-600"></i>
                Ingredients
                <span class="text-sm font-normal text-gray-500 ml-auto"
                >${data.ingredients.length} items</span
                >
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${data.ingredients.map(ingredient => `<div
                class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                >
                <input
                    type="checkbox"
                    class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                />
                <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${ingredient.measure}</span> ${ingredient.ingredient}
                </span>
                </div>`).toString().replaceAll(",", "")}
            </div>
            </div>

            <!-- Instructions -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2
                class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
                <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                Instructions
            </h2>
            <div class="space-y-4">
                ${data.instructions.map(instruction => `<div
                class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                >
                <div
                    class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                >
                    ${data.instructions.indexOf(instruction) + 1}
                </div>
                <p class="text-gray-700 leading-relaxed pt-2">
                    ${instruction}
                </p>
                </div>`).toString().replaceAll(",", "")}
            </div>
            </div>

            <!-- Video Section -->
            ${data.youtube ? `
                <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2
                class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
                <i class="fa-solid fa-video text-red-500"></i>
                Video Tutorial
            </h2>
            <div
                class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
            >
                <iframe
                src="${data.youtube.replace("watch?v=", "embed/")}"
                class="absolute inset-0 w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                >
                </iframe>
            </div>
            </div>` : ""}
        </div>

        <!-- Right Column - Nutrition -->
        <div class="space-y-6">
            <!-- Nutrition Facts -->
            <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
            <h2
                class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
                <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                Nutrition Facts
            </h2>
            <div id="nutrition-facts-container">
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                <div
                class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                >
                <p class="text-sm text-gray-600">Calories per serving</p>
                <p class="text-4xl font-bold text-emerald-600">${nutritionFacts.data.perServing.calories}</p>
                <p class="text-xs text-gray-500 mt-1">Total: ${nutritionFacts.data.totals.calories} cal</p>
                </div>
                <div class="space-y-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">${Math.round(nutritionFacts.data.perServing.protein)}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div
                    class="bg-emerald-500 h-2 rounded-full"
                    style="width: ${Math.round((nutritionFacts.data.perServing.protein / 50) * 100) > 100 ? 100 : Math.round((nutritionFacts.data.perServing.protein / 50) * 100)}%"
                    ></div>
                </div>

                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">${Math.round(nutritionFacts.data.perServing.carbs)}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div
                    class="bg-blue-500 h-2 rounded-full"
                    style="width: ${Math.round((nutritionFacts.data.perServing.carbs / 250) * 100) > 100 ? 100 : Math.round((nutritionFacts.data.perServing.carbs / 250) * 100)}%"
                    ></div>
                </div>

                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${Math.round(nutritionFacts.data.perServing.fat)}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div
                    class="bg-purple-500 h-2 rounded-full"
                    style="width: ${Math.round((nutritionFacts.data.perServing.fat / 65) * 100) > 100 ? 100 : Math.round((nutritionFacts.data.perServing.fat / 65) * 100)}%"
                    ></div>
                </div>

                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">${Math.round(nutritionFacts.data.perServing.fiber)}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div
                    class="bg-orange-500 h-2 rounded-full"
                    style="width: ${Math.round((nutritionFacts.data.perServing.fiber / 25) * 100) > 100 ? 100 : Math.round((nutritionFacts.data.perServing.fiber / 25) * 100)}%"
                    ></div>
                </div>

                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                    <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">${Math.round(nutritionFacts.data.perServing.sugar)}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div
                    class="bg-pink-500 h-2 rounded-full"
                    style="width: ${Math.round((nutritionFacts.data.perServing.sugar / 50) * 100) > 100 ? 100 : Math.round((nutritionFacts.data.perServing.sugar / 50) * 100)}%"
                    ></div>
                </div>
                

                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <span class="text-gray-700">Saturated Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${Math.round(nutritionFacts.data.perServing.saturatedFat)}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div
                    class="bg-red-500 h-2 rounded-full"
                    style="width: ${Math.round((nutritionFacts.data.perServing.saturatedFat / 20) * 100) > 100 ? 100 : Math.round((nutritionFacts.data.perServing.saturatedFat / 20) * 100)}%"
                    ></div>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
        `;
            document.querySelectorAll("#main-content section").forEach(section => {
                section.classList.add("hidden");
            });
            document.querySelector("#meal-details").classList.remove("hidden");
            document.querySelector("#log-meal-btn").addEventListener("click", () => {
                this.logPrompt(data.id, data.category, data.thumbnail, data.name, nutritionFacts.data.perServing.calories, nutritionFacts.data.perServing.protein, nutritionFacts.data.perServing.carbs, nutritionFacts.data.perServing.fat);
            });
            this.hideMainLoader();
        }
        catch (error) {
            document.querySelector("#meal-details #main-content-grid").innerHTML = `
            <p>try reloading</p>
            `;
            document.querySelector("#meal-details #main-content-grid").innerHTML = `
            <div class="flex flex-col items-center justify-center py-12 text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                </div>
                <p class="text-gray-500 text-lg">No recipes found</p>
                <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
            </div>
            `;
            this.hideMainLoader()
        }
    }

    showMainSection() {
        document.querySelectorAll("#main-content section").forEach(section => {
            section.classList.add("hidden");
        });
        document.querySelectorAll("#search-filters-section, #all-recipes-section, #meal-categories-section").forEach(section => {
            section.classList.remove("hidden");
        });
    }

    async getProductsByName() {
        try {
            this.showPartialLoader(document.querySelector("#prduct-scanner-products"));
            const search = document.querySelector("#product-search-input").value;
            const data = await this.getData(`/products/search?q=${search}&page=1&limit=24`, "all");
            let finalData = [...Object.values(data)];
            this.displayResult(finalData, search, "name");
            document.querySelectorAll(".nutri-score-filter").forEach(filterButton => {
                filterButton.addEventListener("click", () => {
                    if (filterButton.dataset.grade) {
                        finalData[2] = finalData[2].filter(item => item.nutritionGrade === filterButton.dataset.grade);
                        finalData[1] = finalData[2].length;
                    }
                    this.displayResult(finalData, search, "name");
                    finalData = [...Object.values(data)];
                });
            });
            this.hidePartialLoader();
        }
        catch (error) {
            document.querySelector("#products-count").innerHTML = `no products found`;
            document.querySelector("#products-grid").innerHTML = `
            <div class="flex flex-col items-center justify-center py-12 text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                </div>
                <p class="text-gray-500 text-lg">No recipes found</p>
                <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
            </div>
            `;
            this.hidePartialLoader();
        }
    }

    async getProductsByBarcode() {
        this.showPartialLoader(document.querySelector("#prduct-scanner-products"));
        try {
            const search = document.querySelector("#barcode-input").value;
            const data = await this.getData(`/products/barcode/${search}`, "all");
            this.scannerLog(search);
            this.displayResult(data, search, "barcode");
            this.hidePartialLoader();
        }
        catch (error) {
            document.querySelector("#products-count").innerHTML = `no products found`;
            document.querySelector("#products-grid").innerHTML = `
            <div class="flex flex-col items-center justify-center py-12 text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                </div>
                <p class="text-gray-500 text-lg">No recipes found</p>
                <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
            </div>
            `;
            this.hidePartialLoader();
        }
    }

    displayResult(data, search, method) {
        this.showPartialLoader(document.querySelector("#prduct-scanner-products"));
        const nutritionGrades = {
            a: "bg-green-500",
            b: "bg-lime-500",
            c: "bg-yellow-500",
            d: "bg-orange-500",
            e: "bg-red-500"
        }
        const novaGroups = {
            1: "bg-green-500",
            2: "bg-lime-500",
            3: "bg-orange-500",
            4: "bg-red-500"
        }
        if (method === "name") {
            if (data[2].length > 0) {
                document.querySelector("#products-count").innerHTML = `Found ${data[1].total} products for "${search}"`
                let blackbox = "";
                data[2].forEach(element => {
                    blackbox += `
                <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${element.barcode}"
                >
                    <div
                    class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                    >
                    <img
                        class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        src="${element.image}"
                        alt="${element.name}"
                        loading="lazy"
                    />

                    <!-- Nutri-Score Badge -->
                    <div
                        class="absolute top-2 left-2 ${nutritionGrades[element.nutritionGrade] ? nutritionGrades[element.nutritionGrade] : "bg-gray-400"} text-white text-xs font-bold px-2 py-1 rounded uppercase"
                    >
                        Nutri-Score ${element.nutritionGrade.toUpperCase()}
                    </div>

                    <!-- NOVA Badge -->
                    ${element.novaGroup ? `<div
                        class="absolute top-2 right-2 ${novaGroups[element.novaGroup]} text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                        title="NOVA ${element.novaGroup}"
                    >
                        ${element.novaGroup}
                    </div>` : ""}
                    
                    </div>

                    <div class="p-4">
                    <p
                        class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                    >
                        ${element.brand}
                    </p>
                    <h3
                        class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                    >
                        ${element.name}
                    </h3>

                    <div
                        class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                    >
                        <span
                        ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                        >
                        ${element.nutrients.calories ? `<span
                        ><i class="fa-solid fa-fire mr-1"></i>${Math.round(element.nutrients.calories)} kcal/100g</span
                        >` : ""}
                    </div>

                    <!-- Mini Nutrition -->
                    <div class="grid grid-cols-4 gap-1 text-center">
                        <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">${element.nutrients.protein.toFixed(1)}g</p>
                        <p class="text-[10px] text-gray-500">Protein</p>
                        </div>
                        <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">${element.nutrients.carbs.toFixed(1)}g</p>
                        <p class="text-[10px] text-gray-500">Carbs</p>
                        </div>
                        <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">${element.nutrients.fat.toFixed(1)}g</p>
                        <p class="text-[10px] text-gray-500">Fat</p>
                        </div>
                        <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">${element.nutrients.sugar.toFixed(1)}g</p>
                        <p class="text-[10px] text-gray-500">Sugar</p>
                        </div>
                    </div>
                    </div>
                </div>
                `;
                });
                document.querySelector("#products-grid").innerHTML = blackbox;
                document.querySelectorAll(".product-card").forEach(card => {
                    card.addEventListener("click", () => {
                        this.scannerLog(card.dataset.barcode);
                    });
                });
            }
            else {
                document.querySelector("#products-count").value = `No products found for "${search}"`;
                document.querySelector("#products-grid").innerHTML = "";
                this.hidePartialLoader();
                return;
            }
            this.hidePartialLoader();
        }
        else if (method === "barcode") {
            if (data.result) {
                document.querySelector("#products-count").innerHTML = `Found product: ${data.result.name}`
                let blackbox = `
                <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${data.result.barcode}"
                >
                    <div
                    class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                    >
                    <img
                        class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        src="${data.result.image}"
                        alt="${data.result.name}"
                        loading="lazy"
                    />

                    <!-- Nutri-Score Badge -->
                    <div
                        class="absolute top-2 left-2 ${nutritionGrades[data.result.nutritionGrade] ? nutritionGrades[data.result.nutritionGrade] : "bg-gray-400"} text-white text-xs font-bold px-2 py-1 rounded uppercase"
                    >
                        Nutri-Score ${data.result.nutritionGrade.toUpperCase()}
                    </div>

                    <!-- NOVA Badge -->
                    ${data.result.novaGroup ? `<div
                        class="absolute top-2 right-2 ${novaGroups[data.result.novaGroup]} text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                        title="NOVA ${data.result.novaGroup}"
                    >
                        ${data.result.novaGroup}
                    </div>` : ""}
                    
                    </div>

                    <div class="p-4">
                    <p
                        class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                    >
                        ${data.result.brand}
                    </p>
                    <h3
                        class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                    >
                        ${data.result.name}
                    </h3>

                    <div
                        class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                    >
                        <span
                        ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                        >
                        ${data.result.nutrients.calories ? `<span
                        ><i class="fa-solid fa-fire mr-1"></i>${Math.round(data.result.nutrients.calories)} kcal/100g</span
                        >` : ""}
                    </div>

                    <!-- Mini Nutrition -->
                    <div class="grid grid-cols-4 gap-1 text-center">
                        <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">8.5g</p>
                        <p class="text-[10px] text-gray-500">Protein</p>
                        </div>
                        <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">45.2g</p>
                        <p class="text-[10px] text-gray-500">Carbs</p>
                        </div>
                        <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">12.3g</p>
                        <p class="text-[10px] text-gray-500">Fat</p>
                        </div>
                        <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">18.5g</p>
                        <p class="text-[10px] text-gray-500">Sugar</p>
                        </div>
                    </div>
                    </div>
                </div>
                `;
                document.querySelector("#products-grid").innerHTML = blackbox;
                document.querySelectorAll(".product-card").forEach(card => {
                    card.addEventListener("click", () => {
                        this.scannerLog(card.dataset.barcode);
                    });
                });
            }
            else {
                document.querySelector("#products-count").value = `No product found with barcode: ${search}`
                document.querySelector("#products-grid").innerHTML = "";
                this.hidePartialLoader();
                return;
            }
            this.hidePartialLoader();
        }
    }

    async scannerLog(productBarcode) {
        try {
            if (document.querySelector("#product-detail-modal")) {
                document.querySelector("#product-detail-modal").remove();
            }
            const nutritionGrades = {
                a: {
                    iconColor: "#038141",
                    backgroundColor: "#03814120",
                    grade: "Excellent"
                },
                b: {
                    iconColor: "#85bb2f",
                    backgroundColor: "#85bb2f20",
                    grade: "Good"
                },
                c: {
                    iconColor: "#fecb02",
                    backgroundColor: "#fecb0220",
                    grade: "Average"
                },
                d: {
                    iconColor: "#ee8100",
                    backgroundColor: "#ee810020",
                    grade: "Poor"
                },
                e: {
                    iconColor: "#e63e11",
                    backgroundColor: "#e63e1120",
                    grade: "Bad"
                }
            }
            const novaGroups = {
                1: {
                    iconColor: "#038141",
                    backgroundColor: "#03814120",
                    grade: "Unprocessed"
                },
                2: {
                    iconColor: "#85bb2f",
                    backgroundColor: "#85bb2f20",
                    grade: "Processed Ingredients"
                },
                3: {
                    iconColor: "#ee8100",
                    backgroundColor: "#ee810020",
                    grade: "Processed"
                },
                4: {
                    iconColor: "#e63e11",
                    backgroundColor: "#e63e1120",
                    grade: "Ultra-processed"
                }
            }
            const data = await this.getData(`/products/barcode/${productBarcode}`);
            const popup = document.createElement("div");
            popup.classList = "fixed inset-0 bg-black/50 flex items-center justify-center z-50";
            popup.id = "product-detail-modal";
            popup.innerHTML = `
        <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">       
            <div class="p-6">
                <!-- Header -->
                <div class="flex items-start gap-6 mb-6">
                    <div class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                        <img src="${data.image}" alt="${data.name}" class="w-full h-full object-contain">
                    </div>
                    <div class="flex-1">
                        <p class="text-sm text-emerald-600 font-semibold mb-1">${data.brand}</p>
                        <h2 class="text-2xl font-bold text-gray-900 mb-2">${data.name}</h2>
                        <p class="text-sm text-gray-500 mb-3">860 g</p>
                        
                        <div class="flex items-center gap-3">
                                ${data.nutritionGrade != "unknown" ? `
                                <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: ${nutritionGrades[data.nutritionGrade].backgroundColor}">
                                    <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold" style="background-color: ${nutritionGrades[data.nutritionGrade].iconColor}">
                                        ${data.nutritionGrade.toUpperCase()}
                                    </span>
                                    <div>
                                        <p class="text-xs font-bold" style="color: ${nutritionGrades[data.nutritionGrade].iconColor}">Nutri-Score</p>
                                        <p class="text-[10px] text-gray-600">${nutritionGrades[data.nutritionGrade].grade}</p>
                                    </div>
                                </div>
                                ` : ""}
                            
                                ${data.novaGroup ? `
                                <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: ${novaGroups[data.novaGroup].backgroundColor}">
                                    <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style="background-color: ${novaGroups[data.novaGroup].iconColor}">
                                        3
                                    </span>
                                    <div>
                                        <p class="text-xs font-bold" style="color: ${novaGroups[data.novaGroup].iconColor}">NOVA</p>
                                        <p class="text-[10px] text-gray-600">${novaGroups[data.novaGroup].grade}</p>
                                    </div>
                                </div>
                                ` : ""}
                            
                        </div>
                    </div>
                    <button class="close-product-modal text-gray-400 hover:text-gray-600">
                        <i class="text-2xl" data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></i>
                    </button>
                </div>
                
                <!-- Nutrition Facts -->
                <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200">
                    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-chart-pie" data-prefix="fas" data-icon="chart-pie" role="img" viewBox="0 0 576 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"></path></svg></i>
                        Nutrition Facts <span class="text-sm font-normal text-gray-500">(per 100g)</span>
                    </h3>
                    
                    <div class="text-center mb-4 pb-4 border-b border-emerald-200">
                        <p class="text-4xl font-bold text-gray-900">${Math.round(data.nutrients.calories)}</p>
                        <p class="text-sm text-gray-500">Calories</p>
                    </div>
                    
                    <div class="grid grid-cols-4 gap-4">
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-emerald-500 h-2 rounded-full" style="width: ${Math.round((data.nutrients.protein / 50) * 100) > 100 ? 100 : Math.round((data.nutrients.protein / 50) * 100)}%"></div>
                            </div>
                            <p class="text-lg font-bold text-emerald-600">${data.nutrients.protein ? data.nutrients.protein.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Protein</p>
                        </div>
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-blue-500 h-2 rounded-full" style="width: ${Math.round((data.nutrients.carbs / 250) * 100) > 100 ? 100 : Math.round((data.nutrients.carbs / 250) * 100)}%"></div>
                            </div>
                            <p class="text-lg font-bold text-blue-600">${data.nutrients.carbs ? data.nutrients.carbs.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Carbs</p>
                        </div>
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-purple-500 h-2 rounded-full" style="width: ${Math.round((data.nutrients.fat / 65) * 100) > 100 ? 100 : Math.round((data.nutrients.fat / 65) * 100)}%"></div>
                            </div>
                            <p class="text-lg font-bold text-purple-600">${data.nutrients.fat ? data.nutrients.fat.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Fat</p>
                        </div>
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-orange-500 h-2 rounded-full" style="width: ${Math.round((data.nutrients.sugar / 50) * 100) > 100 ? 100 : Math.round((data.nutrients.sugar / 50) * 100)}%"></div>
                            </div>
                            <p class="text-lg font-bold text-orange-600">${data.nutrients.sugar ? data.nutrients.sugar.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Sugar</p>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200">
                        <div class="text-center">
                            <p class="text-sm font-semibold text-gray-900">${data.nutrients.protein ? data.nutrients.protein.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Saturated Fat</p>
                        </div>
                        <div class="text-center">
                            <p class="text-sm font-semibold text-gray-900">${data.nutrients.fiber ? data.nutrients.fiber.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Fiber</p>
                        </div>
                        <div class="text-center">
                            <p class="text-sm font-semibold text-gray-900">${data.nutrients.sodium ? data.nutrients.sodium.toFixed(1) : "0.0"}g</p>
                            <p class="text-xs text-gray-500">Salt</p>
                        </div>
                    </div>
                </div>
                <!-- Actions -->
                <div class="flex gap-3">
                    <button class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all" data-barcode="5010029000801">
                        <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>Log This Food
                    </button>
                    <button class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                        Close
                    </button>
                </div>
            </div>
        </div>
        `;
            document.body.appendChild(popup);
            document.querySelectorAll(".close-product-modal").forEach(b => {
                b.addEventListener("click", () => {
                    document.body.removeChild(popup);
                });
            });
            document.querySelector(".add-product-to-log").addEventListener("click", () => {
                this.logFood({ barcode: productBarcode, brand: data.brand, name: data.name, type: "product", servings: 1, calories: Math.round(data.nutrients.calories), protein: Math.round(data.nutrients.protein), carb: Math.round(data.nutrients.carbs), fat: Math.round(data.nutrients.fat) });
                this.showNotification(`${data.name} add to logged meals`);
                document.body.removeChild(popup);
            });
        }
        catch (error) {
            const popup = document.createElement("div");
            popup.classList = "fixed inset-0 bg-black/50 flex items-center justify-center z-50";
            popup.id = "product-detail-modal";
            popup.innerHTML = `
                <p>Try reloading</p>
            `;
            this.hideMainLoader();
        }
    }

    logPrompt(id, category, img, name, cal, protein, carbs, fat) {
        const div = document.createElement("div");
        div.className = "fixed inset-0 bg-black/50 flex items-center justify-center z-50";
        div.id = "log-meal-modal";
        div.innerHTML = `
        <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <div class="flex items-center gap-4 mb-6">
                <img src="${img}" alt="${name}" class="w-16 h-16 rounded-xl object-cover">
                <div>
                    <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                    <p class="text-gray-500 text-sm">${name}</p>
                </div>
            </div>
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
                <div class="flex items-center gap-3">
                    <button id="decrease-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                        <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-minus" data-prefix="fas" data-icon="minus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"></path></svg></i>
                    </button>
                    <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5" class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2">
                    <button id="increase-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                        <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                    </button>
                </div>
            </div>
            <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
                <div class="grid grid-cols-4 gap-2 text-center">
                    <div>
                        <p class="text-lg font-bold text-emerald-600" id="modal-calories">${cal}</p>
                        <p class="text-xs text-gray-500">Calories</p>
                    </div>
                    <div>
                        <p class="text-lg font-bold text-blue-600" id="modal-protein">${protein}g</p>
                        <p class="text-xs text-gray-500">Protein</p>
                    </div>
                    <div>
                        <p class="text-lg font-bold text-amber-600" id="modal-carbs">${carbs}g</p>
                        <p class="text-xs text-gray-500">Carbs</p>
                    </div>
                    <div>
                        <p class="text-lg font-bold text-purple-600" id="modal-fat">${fat}g</p>
                        <p class="text-xs text-gray-500">Fat</p>
                    </div>
                </div>
            </div>
            <div class="flex gap-3">
                <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                    Cancel
                </button>
                <button id="confirm-log-meal" class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                    <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
                    Log Meal
                </button>
            </div>
        </div>
        `;
        document.body.appendChild(div);
        document.querySelector("#cancel-log-meal").addEventListener("click", () => {
            document.body.removeChild(div);
        });
        document.querySelector("#increase-servings").addEventListener("click", () => {
            document.querySelector("#meal-servings").value = Number(document.querySelector("#meal-servings").value) + 0.5;
        });
        document.querySelector("#decrease-servings").addEventListener("click", () => {
            document.querySelector("#meal-servings").value = Number(document.querySelector("#meal-servings").value) - 0.5;
        });
        document.querySelector("#confirm-log-meal").addEventListener("click", () => {
            let serving = Number(document.querySelector("#meal-servings").value);
            this.logFood({ image: img, mealID: id, category: category, name: name, type: "meal", servings: serving, calories: Math.round(cal), protein: Math.round(protein), carb: Math.round(carbs), fat: Math.round(fat) });
            document.body.removeChild(div);
            Swal.fire({
                icon: "success",
                title: "Meal Logged!",
                html: `<p class="text-gray-600">${name} (${serving} serving) has been added to your daily log.</p>
                    ${Math.round(cal) > 0 ? `<p class="text-emerald-600 font-semibold mt-2">+${Math.round(cal)} calories</p>` : ""}`,
                timer: 2000,
                showConfirmButton: false
            });
        });
    }

    async displayCategories() {
        try {
            this.showMainLoader();
            const graphics = {
                "en:plant-based-foods-and-beverages": {
                    icon: "fa-seedling",
                    background: "from-amber-500 to-orange-500"
                },
                "en:plant-based-foods": {
                    icon: "fa-leaf",
                    background: "from-blue-500 to-cyan-500"
                },
                "en:snacks": {
                    icon: "fa-plate-wheat",
                    background: "from-purple-500 to-pink-500"
                },
                "en:sweet-snacks": {
                    icon: "fa-cake-candles",
                    background: "from-sky-400 to-blue-500"
                },
                "en:beverages": {
                    icon: "fa-bowl-rice",
                    background: "from-red-500 to-rose-500"
                },
                "en:dairies": {
                    icon: "fa-bowl-food",
                    background: "from-green-500 to-emerald-500"
                },
                "en:cereals-and-potatoes": {
                    icon: "fa-mug-hot",
                    background: "from-amber-600 to-yellow-500"
                },
                "en:meats-and-their-products": {
                    icon: "fa-drumstick-bite",
                    background: "from-red-600 to-rose-600"
                },
                "en:fermented-foods": {
                    icon: "fa-plate-wheat",
                    background: "from-cyan-500 to-blue-600"
                },
                "en:fermented-milk-products": {
                    icon: "fa-bacon",
                    background: "from-orange-500 to-red-500"
                }
            };
            const data = await this.getData('/products/categories?page=1&limit=10');
            let blackbox = "";
            data.forEach(d => {
                blackbox += `
            <button
            class="product-category-btn px-4 py-2 bg-gradient-to-r ${graphics[d.id].background} text-white rounded-lg text-sm font-medium whitespace-nowrap hover:shadow-lg transition-all"
            data-category="${d.name}"
            >
                <i class="fa-solid ${graphics[d.id].icon} mr-1.5"></i>${d.name}
            </button>
            `;
            });
            document.querySelector("#product-categories").innerHTML = blackbox;
            document.querySelectorAll(".product-category-btn").forEach(b => {
                b.addEventListener("click", async () => {
                    this.showMainLoader();
                    const data = await this.getData(`/products/category/${b.dataset.category}?page=1&limit=24`, "all");
                    this.displayResult([...Object.values(data)], b.dataset.category, "name");
                    this.hideMainLoader();
                });
            });
            this.hideMainLoader();
        }
        catch (error) {
            this.showMainLoader();
            document.querySelector("#product-categories").innerHTML = `<p>Try reloading</p>`;
            this.hideMainLoader();
        }
    }

    initLog() {
        if (!localStorage.getItem("logged-food")) {
            localStorage.setItem("logged-food", JSON.stringify({}));
        }
        let full = JSON.parse(localStorage.getItem("logged-food"));
        let date = new Date;
        date = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");

        if (!full[date]) {
            full[date] = {
                meals: [],
                totalCalories: 0,
                totalProtein: 0,
                totalCarb: 0,
                totalFat: 0
            };
        }
        localStorage.setItem("logged-food", JSON.stringify(full));
    }

    logFood({ image, category, mealID, name, calories, protein, carb, fat, servings, type, barcode, brand }) {
        const food = JSON.parse(localStorage.getItem("logged-food"));
        let date = new Date;
        date = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");

        if (type === "product") {
            food[date].meals.push({
                barcode,
                brand,
                name,
                nutrition: {
                    calories,
                    protein,
                    carb,
                    fat
                },
                type,
                servings,
                loggedAt: new Date()
            });
        }
        else {
            food[date].meals.push({
                category,
                mealID,
                name,
                nutrition: {
                    calories,
                    protein,
                    carb,
                    fat
                },
                servings,
                type,
                image,
                loggedAt: new Date()
            });
        }
        food[date].totalCalories += (calories * servings);
        food[date].totalProtein += (protein * servings);
        food[date].totalCarb += (carb * servings);
        food[date].totalFat += (fat * servings);
        localStorage.setItem("logged-food", JSON.stringify(food));
    }

    showNotification(msg) {
        const div = document.createElement("div");
        div.className = "fixed bottom-4 right-4 bg-emerald-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 toast-notification"
        div.innerHTML = msg;
        document.body.appendChild(div);
        setTimeout(() => {
            document.body.removeChild(div);
        }, 3000);
    }

    displayLogged() {
        const data = JSON.parse(localStorage.getItem("logged-food"));
        let todaysDate = new Date;
        document.querySelector("#foodlog-date").innerHTML = todaysDate.toLocaleDateString("en-us", { weekday: "long", month: "short", day: "numeric" })
        let blackbox = "";
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            let formattedD = [
                d.getFullYear(),
                String(d.getMonth() + 1).padStart(2, "0"),
                String(d.getDate()).padStart(2, "0")
            ].join("-");

            blackbox += `
            <div class="text-center ${d.getDate() === todaysDate.getDate() ? "bg-indigo-100 rounded-xl" : ""}">
                <p class="text-xs text-gray-500 mb-1">${d.toLocaleDateString("en-us", { weekday: "short" })}</p>
                <p class="text-sm font-medium text-gray-900">${d.toLocaleDateString("en-us", { day: "2-digit" })}</p>
                <div class="mt-2 ${data[formattedD] && data[formattedD].totalCalories > 0 ? "text-emerald-600" : "text-gray-300"} ">
                    <p class="text-lg font-bold">${data[formattedD] && data[formattedD].totalCalories > 0 ? data[formattedD].totalCalories : 0}</p>
                    <p class="text-xs">kcal</p>
                </div>
                ${data[formattedD] && data[formattedD].meals.length > 0 ? `<p class="text-xs text-gray-400 mt-1">${data[formattedD].meals.length} items</p>` : ""}
            </div>
            `;
        }
        document.querySelector("#weekly-chart").innerHTML = blackbox;
        todaysDate = [
            todaysDate.getFullYear(),
            String(todaysDate.getMonth() + 1).padStart(2, "0"),
            String(todaysDate.getDate()).padStart(2, "0")
        ].join("-");
        const todayData = data[todaysDate];
        const sectionData = document.querySelector("#foodlog-today-section div");

        document.querySelector("#logged-no").innerHTML = `Logged Items (${todayData.meals.length})`;
        document.querySelector("#choose-recipe").addEventListener("click", () => {
            this.showMainSection();
            document.querySelector("ul li:first-child a").classList.add("bg-emerald-50", "text-emerald-700");
            document.querySelector("ul li:first-child a").classList.remove("text-gray-600", "hover:bg-gray-50");
            document.querySelector("ul li:last-child a").classList.remove("bg-emerald-50", "text-emerald-700");
            document.querySelector("ul li:last-child a").classList.add("text-gray-600", "hover:bg-gray-50");
        });
        document.querySelector("#scan-barcode").addEventListener("click", () => {
            document.querySelectorAll("#main-content section").forEach(section => {
                section.classList.add("hidden");
            });
            document.querySelector("#products-section").classList.remove("hidden");
            document.querySelector("#product-search-input").value = "";
            document.querySelector("#barcode-input").value = "";

            document.querySelector("ul li:nth-child(2) a").classList.add("bg-emerald-50", "text-emerald-700");
            document.querySelector("ul li:nth-child(2) a").classList.remove("text-gray-600", "hover:bg-gray-50");
            document.querySelector("ul li:last-child a").classList.remove("bg-emerald-50", "text-emerald-700");
            document.querySelector("ul li:last-child a").classList.add("text-gray-600", "hover:bg-gray-50");
        });
        document.querySelector("#custom-entry").addEventListener("click", () => {
            document.querySelectorAll("#main-content section").forEach(section => {
                section.classList.add("hidden");
            });
            document.querySelector("#products-section").classList.remove("hidden");
            document.querySelector("#product-search-input").value = "";
            document.querySelector("#barcode-input").value = "";

            document.querySelector("ul li:nth-child(2) a").classList.add("bg-emerald-50", "text-emerald-700");
            document.querySelector("ul li:nth-child(2) a").classList.remove("text-gray-600", "hover:bg-gray-50");
            document.querySelector("ul li:last-child a").classList.remove("bg-emerald-50", "text-emerald-700");
            document.querySelector("ul li:last-child a").classList.add("text-gray-600", "hover:bg-gray-50");
        });
        if (todayData.meals.length > 0) {
            document.querySelector("#clear-foodlog").style.display = 'inline-block';
            document.querySelector("#clear-foodlog").addEventListener("click", () => {
                Swal.fire({
                    title: "Clear Today's Log?",
                    text: "This will remove all logged food items for today.",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#ef4444",
                    cancelButtonColor: "#6b7280",
                    confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                    if (result.isConfirmed) {
                        Swal.fire({
                            title: "Cleared!",
                            text: "Your food log has been cleared.",
                            icon: "success"
                        });
                        todayData.meals = [];
                        todayData.totalCalories = 0;
                        todayData.totalProtein = 0;
                        todayData.totalCarb = 0;
                        todayData.totalFat = 0;
                        localStorage.setItem("logged-food", JSON.stringify(data));
                        this.displayLogged();
                    }
                });
            });
            let blackbox = "";
            todayData.meals.forEach(m => {
                blackbox += `
                <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
                    <div class="flex items-center gap-4">
                        <div class="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                            ${m.type === "meal" ?
                        `<img src="${m.image}" alt="${m.name}" class="w-14 h-14 rounded-xl object-cover">`
                        :
                        `<i class="text-blue-600 text-xl fa-solid fa-box"></i>`
                    }
                        </div>
                        <div>
                            <p class="font-semibold text-gray-900">${m.name}</p>
                            <p class="text-sm text-gray-500">
                                ${m.type === "meal" ? `${m.servings} servings` : m.brand}
                                <span class="mx-1">•</span>
                                <span class="${m.type === "meal" ? 'text-emerald-600' : 'text-blue-600'}">${m.type === "meal" ? "Recipe" : "Product"}</span>
                            </p>
                            <p class="text-xs text-gray-400 mt-1">${new Date(m.loggedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="text-right">
                            <p class="text-lg font-bold text-emerald-600">${m.nutrition.calories}</p>
                            <p class="text-xs text-gray-500">kcal</p>
                        </div>
                        <div class="hidden md:flex gap-2 text-xs text-gray-500">
                            <span class="px-2 py-1 bg-blue-50 rounded">${m.nutrition.protein}g P</span>
                            <span class="px-2 py-1 bg-amber-50 rounded">${m.nutrition.carb}g C</span>
                            <span class="px-2 py-1 bg-purple-50 rounded">${m.nutrition.fat}g F</span>
                        </div>
                        <button data-id="${todayData.meals.indexOf(m)}" class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="0">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash-can" data-prefix="fas" data-icon="trash-can" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"></path></svg></i>
                        </button>
                    </div>
                </div>
                `;
            });
            document.querySelector("#logged-items-list").innerHTML = blackbox;
            document.querySelectorAll(".remove-foodlog-item").forEach(b => {
                b.addEventListener("click", () => {
                    this.remove(b.dataset.index);
                });
            });

            sectionData.querySelector("#calories div span:last-child").innerHTML = `${todayData.totalCalories} / 2000 kcal`;
            sectionData.querySelector("#calories div:last-child div").style.width = `${Math.round((todayData.totalCalories / 2000) * 100) > 100 ? 100 : Math.round((todayData.totalCalories / 2000) * 100)}%`;

            sectionData.querySelector("#protein div span:last-child").innerHTML = `${todayData.totalProtein} / 50 g`;
            sectionData.querySelector("#protein div:last-child div").style.width = `${Math.round((todayData.totalProtein / 50) * 100) > 100 ? 100 : Math.round((todayData.totalProtein / 50) * 100)}%`;

            sectionData.querySelector("#carb div span:last-child").innerHTML = `${todayData.totalCarb} / 250 g`;
            sectionData.querySelector("#carb div:last-child div").style.width = `${Math.round((todayData.totalCarb / 250) * 100) > 100 ? 100 : Math.round((todayData.totalCarb / 250) * 100)}%`;

            sectionData.querySelector("#fat div span:last-child").innerHTML = `${todayData.totalFat} / 50 g`;
            sectionData.querySelector("#fat div:last-child div").style.width = `${Math.round((todayData.totalFat / 65) * 100) > 100 ? 100 : Math.round((todayData.totalFat / 65) * 100)}%`;

        }
        else {
            document.querySelector("#clear-foodlog").style.display = 'none';
            document.querySelector("#logged-items-list").innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i
                class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                ></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">
                Add meals from the Meals page or scan products
                </p>
            </div>
            `;
            sectionData.querySelector("#calories div span:last-child").innerHTML = `0 / 2000 kcal`;
            sectionData.querySelector("#calories div:last-child div").style.width = `0%`;

            sectionData.querySelector("#protein div span:last-child").innerHTML = `0 / 50 g`;
            sectionData.querySelector("#protein div:last-child div").style.width = `0%`;

            sectionData.querySelector("#carb div span:last-child").innerHTML = `0 / 250 g`;
            sectionData.querySelector("#carb div:last-child div").style.width = `0%`;

            sectionData.querySelector("#fat div span:last-child").innerHTML = `0 / 50 g`;
            sectionData.querySelector("#fat div:last-child div").style.width = `0%`;

        }
    }

    remove(index) {
        const data = JSON.parse(localStorage.getItem("logged-food"));
        let todaysDate = new Date;
        todaysDate = [
            todaysDate.getFullYear(),
            String(todaysDate.getMonth() + 1).padStart(2, "0"),
            String(todaysDate.getDate()).padStart(2, "0")
        ].join("-");
        data[todaysDate].meals.splice(index, 1);
        localStorage.setItem("logged-food", JSON.stringify(data));
        this.displayLogged();
        this.showNotification("Item removed from log");
    }
}


const handleData = new HandleData();
handleData.displayCategories();
handleData.displayTypes('/meals/categories');
handleData.displayAreas('/meals/areas');
handleData.displayRecipe('/meals/random?count=25');
handleData.initLog();
document.querySelector("#search-input").addEventListener("input", () => {
    handleData.searchData(document.querySelector("#search-input").value);
});

handleData.showSections();
handleData.showMainSection();

document.querySelector("#search-product-btn").addEventListener("click", () => {
    handleData.getProductsByName();
});

document.querySelector("#lookup-barcode-btn").addEventListener("click", () => {
    handleData.getProductsByBarcode();
});