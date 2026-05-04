// The Massive Zomato-Style Database
const database = [
    { id: 1, category: "Burger", name: "Nashville Tikka Burger", type: "non-veg", price: 19, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", desc: "Spicy chicken ticket in a Nashville hot-oil bath on brioche.", recipe: "1. Brine chicken in lassi. 2. Double-dredge in spiced flour. 3. Dip in cayenne-infused ghee after frying." },
    { id: 2, category: "Burger", name: "Gully Boy Hot Dog", type: "non-veg", price: 14, img: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600", desc: "Beef frankfurter topped with keema and pickled onions.", recipe: "1. Grill beef frank. 2. Top with slow-simmered lamb keema. 3. Garnish with mint chutney and nylon sev." },
    { id: 3, category: "Burger", name: "Aloo Tikki Supreme", type: "veg", price: 12, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600", desc: "Crispy potato patty with American cheese and mint mayo.", recipe: "1. Mash potatoes with peas and Indian spices. 2. Deep fry till golden. 3. Assemble with cheese and house-special mint mayo." },
    { id: 4, category: "Pizza", name: "New York Margherita", type: "veg", price: 22, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600", desc: "Classic NY slice with fresh basil and San Marzano tomatoes.", recipe: "1. Stretch dough thin. 2. Spread crushed San Marzano tomatoes. 3. Top with fresh mozzarella and bake at 500°F." },
    { id: 5, category: "Pizza", name: "Chicken Tikka Crust", type: "non-veg", price: 26, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600", desc: "Charcoal smoked chicken tikka on a wood-fired crust.", recipe: "1. Marinate chicken in tandoori spices. 2. Bake crust halfway. 3. Top with chicken, jalapeños, and mozzarella." },
    { id: 6, category: "Pizza", name: "Paneer Makhani Pie", type: "veg", price: 24, img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600", desc: "Creamy makhani sauce base topped with paneer cubes.", recipe: "1. Simmer tomatoes, butter, and cream for makhani base. 2. Spread on crust instead of pizza sauce. 3. Top with paneer." },
    { id: 7, category: "Pasta", name: "Tandoori Alfredo Penne", type: "veg", price: 18, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600", desc: "Rich alfredo sauce infused with mild tandoori spices.", recipe: "1. Boil penne pasta. 2. Make white sauce with cream and garlic. 3. Stir in a pinch of tandoori masala and toss pasta." },
    { id: 8, category: "Pasta", name: "Spicy Keema Spaghetti", type: "non-veg", price: 21, img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600", desc: "Indian-style lamb mince sauce over Italian spaghetti.", recipe: "1. Cook lamb keema with tomatoes and garam masala. 2. Boil spaghetti. 3. Mix and top with parmesan." },
    { id: 9, category: "Starters", name: "Paneer Patriot Wings", type: "veg", price: 15, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600", desc: "Crispy paneer cubes tossed in Buffalo-Masala glaze.", recipe: "1. Cube paneer and coat in cornstarch. 2. Flash fry. 3. Toss in 50/50 mix of Buffalo sauce and Garam Masala butter." },
    { id: 10, category: "Starters", name: "Independence Tandoori Ribs", type: "non-veg", price: 32, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600", desc: "Baby back ribs marinated in yogurt and Applewood smoked.", recipe: "1. 24-hour yogurt & ginger-garlic marination. 2. Slow smoke over hickory. 3. Finish in a high-heat clay oven." },
    { id: 11, category: "Dessert", name: "Manhattan Malai Kofta", type: "veg", price: 21, img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600", desc: "Classic kofta balls in a rich New York cheesecake-inspired gravy.", recipe: "1. Blend cashews and cream cheese for a velvet base. 2. Fry potato-paneer dumplings. 3. Simmer gently with saffron." },
    { id: 12, category: "Shake", name: "Oreo Lassi Thickshake", type: "veg", price: 10, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600", desc: "Fusion of Punjabi lassi and American Oreo milkshake.", recipe: "1. Blend thick yogurt, sugar, and milk. 2. Crush 4 Oreos into the blender. 3. Top with whipped cream and Oreo crumbs." }
];

let currentDiet = 'all';
let currentCategory = 'All';
let searchTerm = ""; 
let cart = []; 

const categories = ['All', ...new Set(database.map(item => item.category))];

function initCategories() {
    const container = document.getElementById('category-container');
    container.innerHTML = categories.map(cat => `
        <button onclick="setCategory('${cat}')" 
                class="category-btn whitespace-nowrap px-5 py-2 text-xs font-bold border ${cat === 'All' ? 'border-[--navy] bg-[--navy] text-white' : 'border-slate-300 text-slate-600 bg-white hover:bg-slate-50'} rounded-xl transition tracking-wide">
            ${cat}
        </button>
    `).join('');
}

function handleSearch() {
    const searchInput = document.getElementById('menu-search');
    const clearBtn = document.getElementById('clear-search');
    searchTerm = searchInput.value.toLowerCase();
    searchTerm.length > 0 ? clearBtn.classList.remove('hidden') : clearBtn.classList.add('hidden');
    renderMenu(); 
}

function clearSearch() {
    const searchInput = document.getElementById('menu-search');
    searchInput.value = "";
    searchTerm = "";
    document.getElementById('clear-search').classList.add('hidden');
    renderMenu();
    searchInput.focus();
}

function setCategory(cat) {
    document.getElementById('sound-click').play();
    currentCategory = cat;
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.className = (btn.innerText === cat) 
            ? "category-btn whitespace-nowrap px-5 py-2 text-xs font-bold border border-[--navy] bg-[--navy] text-white rounded-xl transition tracking-wide"
            : "category-btn whitespace-nowrap px-5 py-2 text-xs font-bold border border-slate-300 text-slate-600 bg-white hover:bg-slate-50 rounded-xl transition tracking-wide";
    });
    renderMenu();
}

function setDiet(diet) {
    document.getElementById('sound-click').play();
    currentDiet = diet;
    document.querySelectorAll('.diet-btn').forEach(b => {
        b.classList.toggle('bg-[--navy]', b.innerText.toLowerCase() === diet);
        b.classList.toggle('text-white', b.innerText.toLowerCase() === diet);
    });
    renderMenu();
}

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const filteredData = database.filter(item => {
        const matchDiet = currentDiet === 'all' || item.type === currentDiet;
        const matchCat = currentCategory === 'All' || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(searchTerm) || item.desc.toLowerCase().includes(searchTerm);
        return matchDiet && matchCat && matchSearch;
    });

    if(filteredData.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center text-slate-400 py-10">No items found.</div>`;
        return;
    }

    grid.innerHTML = filteredData.map(item => {
        const cartItem = cart.find(i => i.id === item.id);
        const qty = cartItem ? cartItem.quantity : 0;

        return `
        <div class="food-card bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition">
            <img src="${item.img}" class="w-full h-64 object-cover" loading="lazy">
            <div class="p-8">
                <div class="flex justify-between items-center mb-2">
                    <span class="${item.type === 'veg' ? 'text-green-600' : 'text-red-600'} text-[10px] font-bold">● ${item.type.toUpperCase()}</span>
                    <span class="text-xs text-slate-400 font-bold uppercase tracking-widest">${item.category}</span>
                    <span class="font-bold text-[--navy]">$${item.price}</span>
                </div>
                <h3 class="serif text-xl mb-3">${item.name}</h3>
                <p class="text-slate-400 text-sm font-light mb-6 line-clamp-2">${item.desc}</p>
                
                <div class="flex flex-col gap-3">
                    <div class="flex gap-2 items-center">
                        <button onclick="openRecipe(${item.id})" class="p-3 text-[10px] font-bold border border-slate-200 rounded-xl hover:bg-slate-50 transition uppercase">Recipe</button>
                        
                        ${qty === 0 ? 
                            `<button onclick="updateQuantity(${item.id}, 1)" class="flex-1 py-3 text-[10px] font-bold bg-[--navy] text-white rounded-xl hover:bg-[--red] transition tracking-widest uppercase">Add</button>` :
                            `<div class="flex-1 flex items-center justify-between bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <button onclick="updateQuantity(${item.id}, -1)" class="px-4 py-3 bg-slate-200 hover:bg-[--red] hover:text-white transition font-bold text-lg">-</button>
                                <span class="font-bold text-[--navy]">${qty}</span>
                                <button onclick="updateQuantity(${item.id}, 1)" class="px-4 py-3 bg-slate-200 hover:bg-green-600 hover:text-white transition font-bold text-lg">+</button>
                            </div>`
                        }
                    </div>
                    
                    ${qty > 0 ? 
                        `<button onclick="triggerPlaceOrder('${item.name}')" class="w-full py-2 text-[9px] font-black bg-[--red] text-white rounded-lg hover:brightness-110 transition tracking-tighter uppercase shadow-md animate-pulse">Place Order Now</button>` 
                        : ''
                    }
                </div>
            </div>
        </div>`;
    }).join('');
}

function openRecipe(id) {
    const item = database.find(i => i.id === id);
    document.getElementById('sound-pop').play();
    document.getElementById('modal-body').innerHTML = `
        <div class="p-10">
            <h2 class="serif text-3xl text-[--navy] mb-2">${item.name}</h2>
            <div class="h-1 w-16 bg-[--red] mb-6"></div>
            <p class="text-slate-600 leading-relaxed text-sm mb-6 whitespace-pre-line">${item.recipe.split('. ').join('.\n')}</p>
            <button onclick="closeModal()" class="w-full py-4 bg-slate-100 rounded-2xl font-bold text-[--navy] text-xs tracking-widest uppercase">Close</button>
        </div>
    `;
    document.getElementById('modal').classList.remove('hidden');
}

function updateQuantity(id, change) {
    const itemInDb = database.find(i => i.id === id);
    const cartIndex = cart.findIndex(i => i.id === id);

    if (cartIndex > -1) {
        cart[cartIndex].quantity += change;
        if (cart[cartIndex].quantity <= 0) {
            cart.splice(cartIndex, 1);
        }
    } else if (change > 0) {
        cart.push({ ...itemInDb, quantity: 1 });
    }

    document.getElementById('sound-click').play();
    updateCartUI();
    renderMenu(); 
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = totalItems;
}

// Ye function tumhara "Congratulations" interface trigger karega
function triggerPlaceOrder(itemName) {
    // Show the success screen
    document.getElementById('order-success').classList.remove('hidden');
    document.getElementById('order-success').style.display = 'flex';
    
    // Play Success Sound
    const successSound = document.getElementById('sound-success');
    successSound.currentTime = 0;
    successSound.play();

    // Voice Message
    const text = `Congratulations! Your ${itemName} is being prepared with patriotic precision. Thank you for ordering from Mehul's Liberty Grills!`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);

    // Clear cart after placing order
    cart = [];
    updateCartUI();
    renderMenu();
}

function closeSuccess() {
    document.getElementById('order-success').classList.add('hidden');
    document.getElementById('order-success').style.display = 'none';
    window.speechSynthesis.cancel(); 
}

function closeModal() { document.getElementById('modal').classList.add('hidden'); }

function toggleCart() {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    // Agar cart view karna hai toh yahan list dikha sakte ho
    let total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    alert(`Total Items: ${document.getElementById('cart-count').innerText}\nTotal Bill: $${total}`);
}

// Init
initCategories();
renderMenu();
// Sorting Logic Function
function sortMenu(criteria) {
    // Click sound play karein
    document.getElementById('sound-click').play();
    
    if (criteria === 'low-to-high') {
        database.sort((a, b) => a.price - b.price);
    } else if (criteria === 'high-to-low') {
        database.sort((a, b) => b.price - a.price);
    } else if (criteria === 'popularity' || criteria === 'rating') {
        // Randomly shuffle for popularity simulation
        database.sort(() => Math.random() - 0.5);
    }

    // Menu ko naye order mein dikhane ke liye render call karein
    renderMenu();
}
function resetMenu() {
    database.sort((a, b) => a.id - b.id); // Original order
    currentDiet = 'all';
    currentCategory = 'All';
    searchTerm = "";
    
    // UI Cleanup
    document.getElementById('menu-search').value = "";
    setDiet('all');
    setCategory('All');
    
    renderMenu();
}

// ISSE PURANE WALE TOGGLEMENU KI JAGAH REPLACE KARO
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const btn = document.querySelector('button[onclick="toggleMenu()"]');
    
    if(sidebar && overlay) {
        // 'open' class CSS se connect hogi aur sidebar bahar aayega
        sidebar.classList.toggle('open');
        // 'show' class se piche ka parda (overlay) dikhega
        overlay.classList.toggle('show');
        // Button ka animation trigger hoga
        if(btn) btn.classList.toggle('menu-active');
        
        // Sound bajega
        const sound = document.getElementById('sound-click');
        if(sound) sound.play();
    }
}


const layer = document.getElementById('interaction-layer');
const splash = document.getElementById('splash-screen');
const main = document.getElementById('main-content');
const typewriterElement = document.getElementById('typewriter');
const audio = document.getElementById('welcome-audio');

// --- मुख्य फंक्शन जो सब कुछ शुरू करेगा ---
function startExperience() {
    // 1. लेयर हटाओ ताकि दोबारा क्लिक न हो
    if (layer) layer.remove();

    
    // 2. ऑडियो प्ले करो (User Interaction के बाद ही चलेगा)
    audio.play().catch(err => console.log("Audio play blocked or file missing:", err));

    // 3. टाइपराइटर एनीमेशन शुरू करो
    let i = 0;
    const text = "MEHUL'S LIBERTY GRILLS";
    typewriterElement.innerHTML = "";

    function type() {
        if (i < text.length) {
            // "MEHUL'S" को लाल रंग देने के लिए
            if (text.substring(i, i + 7) === "MEHUL'S") {
                typewriterElement.innerHTML += `<span style="color: #B22234; text-shadow: 0 0 15px rgba(178,34,52,0.5);">MEHUL'S</span>`;
                i += 7;
            } else {
                typewriterElement.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(type, 100);
        } else {
            // टाइपिंग खत्म होने के बाद ट्रांजिशन
            finishSplash();
        }
    }
    type();
}

function finishSplash() {
    setTimeout(() => {
        splash.style.opacity = '0';
        setTimeout(() => {
            splash.style.display = 'none';
            main.style.opacity = '1';
            main.style.transform = 'scale(1)';
            main.style.pointerEvents = 'all'; // वेबसाइट इंटरैक्टिव बनाओ
        }, 1000);
    }, 1200);
}

// --- इवेंट लिसनर्स (Click और Enter Key) ---

// 1. माउस क्लिक या मोबाइल टच के लिए
layer.addEventListener('click', startExperience, { once: true });

// 2. कीबोर्ड ENTER की के लिए
document.addEventListener('keydown', function(e) {
    if (e.key === "Enter") {
        startExperience();
    }
}, { once: true });


/* =====================================================
   WORLD HERITAGE V3 (MAIN HOME EXACT STYLE MATCH)
   Replace your OLD heritage functions with this full code
===================================================== */

/* ---------- DATA ---------- */
const heritageData = {
  USA:{slogan:"Land of Opportunity",colors:["#B22234","#ffffff","#3C3B6E"],flag:"https://flagcdn.com/w40/us.png",
  foods:[
    {id:103,name:"Smoked Brisket",price:32,type:"non-veg",img:"https://images.unsplash.com/photo-1544025162-d76694265947?w=600",desc:"Slow smoked premium brisket."},
    {id:104,name:"Cheese Burger",price:20,type:"non-veg",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",desc:"Classic American burger."}
  ]},
  India:{slogan:"Atithi Devo Bhava",colors:["#FF9933","#ffffff","#138808"],flag:"https://flagcdn.com/w40/in.png",
    foods:[
      {id:101,name:"Butter Chicken",price:22,type:"non-veg",img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",desc:"Creamy tomato gravy with tandoori chicken."},
      {id:102,name:"Paneer Tikka",price:18,type:"veg",img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",desc:"Char grilled cottage cheese cubes."}
    ]},
  Italy:{slogan:"La Dolce Vita",colors:["#009246","#ffffff","#CE2B37"],flag:"https://flagcdn.com/w40/it.png",
    foods:[
      {id:105,name:"Margherita Pizza",price:24,type:"veg",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",desc:"Classic Italian pizza."},
      {id:106,name:"Truffle Pasta",price:26,type:"veg",img:"https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600",desc:"Creamy truffle pasta."}
    ]},
  Japan:{slogan:"Omotenashi Spirit",colors:["#ffffff","#BC002D"],flag:"https://flagcdn.com/w40/jp.png",
    foods:[
      {id:107,name:"Sushi Roll",price:28,type:"non-veg",img:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",desc:"Fresh handcrafted sushi."},
      {id:108,name:"Ramen Bowl",price:22,type:"non-veg",img:"https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=600",desc:"Rich broth ramen."}
    ]},
  China:{slogan:"Ancient Forbidden Flavors",colors:["#DE2910","#FFDE00"],flag:"https://flagcdn.com/w40/cn.png",
    foods:[
      {id:109,name:"Dim Sum",price:19,type:"veg",img:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",desc:"Traditional dim sum."}
    ]},
  Mexico:{slogan:"Viva La Vida",colors:["#006847","#ffffff","#CE1126"],flag:"https://flagcdn.com/w40/mx.png",
    foods:[
      {id:110,name:"Birria Taco",price:18,type:"non-veg",img:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600",desc:"Juicy authentic tacos."}
    ]},
  Turkey:{slogan:"The Ottoman Feast",colors:["#E30A17","#ffffff"],flag:"https://flagcdn.com/w40/tr.png",
    foods:[
      {id:111,name:"Sultan Kebab",price:30,type:"non-veg",img:"https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600",desc:"Charcoal grilled kebab."}
    ]},
  Greece:{slogan:"Food of the Gods",colors:["#0D5EAF","#ffffff"],flag:"https://flagcdn.com/w40/gr.png",
    foods:[
      {id:112,name:"Greek Salad",price:16,type:"veg",img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",desc:"Fresh feta salad."}
    ]},
  France:{slogan:"Liberté, Égalité, Fraternité",colors:["#0055A4","#ffffff","#EF4135"],flag:"https://flagcdn.com/w40/fr.png",
    foods:[
      {id:113,name:"Croissant",price:12,type:"veg",img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600",desc:"Flaky butter croissant."}
    ]},
  Thailand:{slogan:"Land of Smiles",colors:["#A51931","#ffffff","#2D2A4A"],flag:"https://flagcdn.com/w40/th.png",
    foods:[
      {id:114,name:"Pad Thai",price:20,type:"veg",img:"https://images.unsplash.com/photo-1559314809-0f31657def5e?w=600",desc:"Sweet tangy noodles."}
    ]}
};

/* ---------- STATE ---------- */
let hCountry = "USA";
let hDiet = "all";
let hSearch = "";
let hCart = [];

/* ---------- OPEN PAGE ---------- */
function openGlobalTour(){
  document.getElementById("main-content").style.display = "none";

  const html = `
  <div id="heritage-page" class="fixed inset-0 z-[9999] overflow-y-auto bg-white">

    <!-- TOP NAV EXACT HOME STYLE -->
    <nav class="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100 p-5 shadow-sm">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        <!-- LEFT : HAMBURGER + TITLE -->
        <div class="flex items-center gap-4 w-full md:w-auto">
          <button onclick="closeHeritage()"  class="fixed top-5 left-5 z-[100] p-3 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 active:scale-95 transition-transform">
          <div class="w-6 h-0.5 bg-[--navy] mb-1.5 transition-all" id="bar1"></div>
          <div class="w-4 h-0.5 bg-[--navy] mb-1.5 transition-all" id="bar2"></div>
          <div class="w-6 h-0.5 bg-[--navy] transition-all" id="bar3"></div>
          </button>

          <div class="serif text-2xl font-bold whitespace-nowrap">
            <span class="text-[--red]">WORLD</span>
            <span class="text-[--navy]">HERITAGE</span>
          </div>
        </div>

              <div class="flex gap-4 bg-slate-100 p-1 rounded-full px-4 shrink-0">
        <button onclick="setHeritageDiet('all')" class="diet-btn text-[10px] font-bold px-4 py-2 rounded-full bg-[--navy] text-white">ALL</button>
        <button onclick="setHeritageDiet('veg')" class="diet-btn text-[10px] font-bold px-4 py-2 rounded-full hover:bg-white transition">VEG</button>
        <button onclick="setHeritageDiet('non-veg')" class="diet-btn text-[10px] font-bold px-4 py-2 rounded-full hover:bg-white transition">NON-VEG</button>
        <!-- Sort By Container -->
<div class="relative inline-block text-left group">
<!-- Main Button -->
<button class="flex items-center gap-2 px-4 py-2 bg-[--navy] border border-white/10 rounded-xl text-white text-sm font-medium hover:bg-white/5 transition-all">
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>
Sort By
</button>

<!-- Dropdown Menu (Appears on Hover) -->
<div class="absolute right-0 w-48 mt-2 origin-top-right bg-[#1a1c2e] border border-white/10 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
<div class="p-2 space-y-1">
    

    
    <!-- Option: Popularity -->
    <button onclick="sortHeritage('Popularity')" class="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 text-sm transition-colors text-left">
        Popularity
        <span class="text-[--red] text-[10px] font-bold">HOT</span>
    </button>

    <!-- Option: Price Low to High -->
    <button  onclick="sortHeritage('low-to-high')" class="w-full flex items-center px-3 py-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 text-sm transition-colors text-left">
        Price: Low to High
    </button>

    <!-- Option: Price High to Low -->
    <button  onclick="sortHeritage('high-to-low')" class="w-full flex items-center px-3 py-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 text-sm transition-colors text-left">
        Price: High to Low
    </button>

   <!-- Option: Rating -->
   <button onclick="sortHeritage('Rating')" class="w-full flex items-center px-3 py-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 text-sm transition-colors text-left">
    Rating (High to Low)

    <!-- Separator Line -->
<div class="h-px bg-white/10 my-1"></div>

<!-- Reset Option -->
<button onclick="resetMenu()" class="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-[--red] hover:bg-white/5 text-sm font-bold transition-colors text-left">
<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
Reset to Default
</button>
</div>
</div>
</div>
    </div>
    
</div>

<div class="max-w-7xl mx-auto mt-4 overflow-x-auto category-scroll flex gap-3 pb-2" id="category-container"></div>


      <!-- COUNTRY TABS -->
      <div id="country-tabs" class="max-w-7xl mx-auto mt-4 overflow-x-auto flex gap-3 pb-2 category-scroll"></div>

      <div class="max-w-7xl mx-auto mt-4 px-4">
      <div class="flex items-center gap-4 w-full">
        
        <div class="relative flex-1">
          <input id="heritage-search" oninput="searchHeritage()" placeholder="Search for dishes..."
            class="w-full p-4 pl-12 pr-12 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-[--navy] outline-none transition shadow-sm">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 text-xl">🔍</span>
        </div>
    
        <div onclick="toggleHeritageCart()" 
          class="bg-[--navy] text-white px-6 py-4 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-red-600 transition shadow-lg shrink-0">
          <span class="text-xl">🛒</span>
          <span id="h-cart-count" class="font-bold">0</span>
          <span class="hidden md:inline text-xs uppercase tracking-widest font-bold border-l pl-3 border-white/20">View Cart</span>
        </div>
    
      </div>
    </div>
    </nav>

  

    <!-- HERO -->
    <section id="heritage-hero" class="max-w-7xl mx-auto p-8 text-center">
      <img id="country-flag-big" class="mx-auto w-20 h-20 object-cover rounded-2xl shadow-lg mb-4">
      <h2 id="country-title" class="serif text-5xl mb-2"></h2>
      <p id="country-slogan" class="font-semibold text-lg"></p>
    </section>

    <!-- GRID -->
    <main id="heritage-grid" class="max-w-7xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"></main>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", html);

  renderCountryTabs();
  loadCountry("USA");
}

/* ---------- COUNTRY TABS ---------- */
function renderCountryTabs(){
  const tabs = document.getElementById("country-tabs");
  tabs.innerHTML = Object.keys(heritageData).map(c=>`
    <button onclick="loadCountry('${c}')"
      class="country-btn whitespace-nowrap px-5 py-2 text-xs font-bold border border-slate-300 text-slate-700 bg-white rounded-xl transition tracking-wide flex items-center gap-2">
      <img src="${heritageData[c].flag}" class="w-4 h-4 rounded-full object-cover">
      <span>${c}</span>
    </button>
  `).join("");
}

/* ---------- LOAD COUNTRY ---------- */
function loadCountry(country){
  hCountry = country;
  const data = heritageData[country];

  document.querySelectorAll(".country-btn").forEach(btn=>{
    const active = btn.innerText.trim() === country;
    btn.className = active
      ? "country-btn whitespace-nowrap px-5 py-2 text-xs font-bold border border-[--navy] bg-[--navy] text-white rounded-xl transition tracking-wide flex items-center gap-2"
      : "country-btn whitespace-nowrap px-5 py-2 text-xs font-bold border border-slate-300 text-slate-700 bg-white rounded-xl transition tracking-wide flex items-center gap-2";
  });

  document.getElementById("heritage-page").style.background =
   `linear-gradient(135deg, ${data.colors.join(",")})`;

  document.getElementById("country-title").innerText = country;
  document.getElementById("country-slogan").innerText = data.slogan;
  document.getElementById("country-flag-big").src = data.flag;

  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(data.slogan);
  u.rate = 0.92;
  speechSynthesis.speak(u);

  renderHeritageFoods();
}

/* ---------- FOOD GRID EXACT STYLE ---------- */
function renderHeritageFoods(){
  let foods = [...heritageData[hCountry].foods];

  if(hDiet !== "all") foods = foods.filter(i=>i.type===hDiet);
  if(hSearch) foods = foods.filter(i =>
    i.name.toLowerCase().includes(hSearch) ||
    i.desc.toLowerCase().includes(hSearch)
  );

  const grid = document.getElementById("heritage-grid");

  if(!foods.length){
    grid.innerHTML = `<div class="col-span-full text-center text-slate-500 py-12">No items found.</div>`;
    return;
  }

  grid.innerHTML = foods.map(item=>{
    const found = hCart.find(x=>x.id===item.id);
    const qty = found ? found.quantity : 0;

    return `
    <div class="food-card bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition">
      <img src="${item.img}" class="w-full h-64 object-cover">

      <div class="p-8">
        <div class="flex justify-between items-center mb-2">
          <span class="${item.type==='veg'?'text-green-600':'text-red-600'} text-[10px] font-bold">
            ● ${item.type.toUpperCase()}
          </span>
          <span class="font-bold text-[--navy]">$${item.price}</span>
        </div>

        <h3 class="serif text-xl mb-3">${item.name}</h3>
        <p class="text-slate-500 text-sm mb-6">${item.desc}</p>

        ${
          qty===0
          ? `<button onclick="updateHeritageQty(${item.id},1)" class="w-full py-3 text-[10px] font-bold bg-[--navy] text-white rounded-xl hover:bg-[--red] transition tracking-widest uppercase">Add</button>`
          : `<div class="flex items-center justify-between bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
              <button onclick="updateHeritageQty(${item.id},-1)" class="px-4 py-3 bg-slate-200 font-bold text-lg">-</button>
              <span class="font-bold text-[--navy]">${qty}</span>
              <button onclick="updateHeritageQty(${item.id},1)" class="px-4 py-3 bg-slate-200 font-bold text-lg">+</button>
            </div>`
        }
      </div>
    </div>`;
  }).join("");
}

/* ---------- FEATURES ---------- */
function setHeritageDiet(type) {
  hDiet = type;
  
  // साउंड प्ले करो (Error handling के साथ)
  const sound = document.getElementById('sound-click');
  if (sound) sound.play();

  // सारे बटन्स को ढूंढो और उनका कलर अपडेट करो
  document.querySelectorAll(".diet-btn").forEach(btn => {
    // अगर बटन का टेक्स्ट टाइप (all, veg, non-veg) से मैच करता है
    const isActive = btn.innerText.toLowerCase() === type.toLowerCase();
    
    if (isActive) {
      btn.classList.add("bg-[--navy]", "text-white");
      btn.classList.remove("bg-white", "text-slate-700"); // पुराने कलर्स हटाओ
    } else {
      btn.classList.remove("bg-[--navy]", "text-white");
      btn.classList.add("hover:bg-white", "transition"); // डिफ़ॉल्ट स्टाइल वापस लाओ
    }
  });

  renderHeritageFoods();
}

function searchHeritage(){
  hSearch = document.getElementById("heritage-search").value.toLowerCase();
  renderHeritageFoods();
}


function sortHeritage(mode) {
  // 1. साउंड प्ले करो
  const sound = document.getElementById('sound-click');
  if (sound) sound.play();

  // 2. डेटा की एक कॉपी बनाओ (Spread operator '...' का यूज़ करके)
  // इससे ओरिजिनल डेटा सुरक्षित रहता है और सॉर्टिंग सही से होती है
  let foodsCopy = [...heritageData[hCountry].foods];

  // 3. सॉर्टिंग लॉजिक
  if (mode === "low-to-high") {
      foodsCopy.sort((a, b) => a.price - b.price);
  } else if (mode === "high-to-low") {
      foodsCopy.sort((a, b) => b.price - a.price);
  } else if (mode === "Rating" || mode === "Popularity") {
      foodsCopy.sort(() => Math.random() - 0.5);
  }

  // 4. सबसे ज़रूरी स्टेप: 
  // सॉर्ट किए हुए डेटा को वापस ओरिजिनल ऑब्जेक्ट में डालो ताकि render फंक्शन उसे उठा सके
  heritageData[hCountry].foods = foodsCopy;

  // 5. अब रेंडर करो
  renderHeritageFoods();
}
  
  
function updateHeritageQty(id,change){
  let allFoods = Object.values(heritageData).flatMap(x=>x.foods);
  const item = allFoods.find(x=>x.id===id);
  const i = hCart.findIndex(x=>x.id===id);

  if(i>-1){
    hCart[i].quantity += change;
    if(hCart[i].quantity<=0) hCart.splice(i,1);
  } else if(change>0){
    hCart.push({...item,quantity:1});
  }

  document.getElementById("h-cart-count").innerText =
    hCart.reduce((a,b)=>a+b.quantity,0);

  renderHeritageFoods();
}

function toggleHeritageCart(){
  if(hCart.length===0){ alert("Your cart is empty!"); return; }

  let total = hCart.reduce((s,i)=>s+i.price*i.quantity,0);
  let items = hCart.map(i=>`${i.name} x${i.quantity}`).join("\n");

  alert(`${items}\n\nTotal Bill: $${total}`);
}

function closeHeritage(){
  const page = document.getElementById("heritage-page");
  if(page) page.remove();
  document.getElementById("main-content").style.display = "block";
  const sound = document.getElementById('sound-click');
  if(sound) sound.play();
}
// 5. CORE LOGIC
function selectAllHeritage(btn) {
    h_currentMode = "all";
    document.querySelectorAll('.country-pill').forEach(p => {
        p.style.background = 'white'; p.style.color = '#64748b'; p.style.borderColor = '#e2e8f0';
    });
    btn.style.background = 'black'; btn.style.color = 'white'; btn.style.borderColor = 'black';

    let allItems = [];
    Object.keys(heritageDatabase).forEach(k => allItems = [...allItems, ...heritageDatabase[k].foods]);
    renderHGrid(allItems, "#1e1b4b");
    window.speechSynthesis.cancel();
}

function selectHeritageCountry(country, btn) {
    h_currentMode = country;
    const d = heritageDatabase[country];
    document.querySelectorAll('.country-pill').forEach(p => {
        p.style.background = 'white'; p.style.color = '#64748b'; p.style.borderColor = '#e2e8f0';
    });
    btn.style.background = d.theme; btn.style.color = 'white'; btn.style.borderColor = d.theme;

    window.speechSynthesis.cancel();
    const talk = new SpeechSynthesisUtterance(d.slogan);
    talk.rate = 0.9;
    window.speechSynthesis.speak(talk);

    renderHGrid(d.foods, d.theme);
}

function renderHGrid(items, theme) {
    const grid = document.getElementById('h-grid');
    if(!grid) return;
    grid.innerHTML = items.map(f => `
        <div class="bg-white rounded-[2rem] border border-slate-50 overflow-hidden shadow-sm flex flex-col h-full relative group hover:shadow-lg transition">
            <div class="h-52 overflow-hidden"><img src="${f.img}" class="w-full h-full object-cover"></div>
            <div class="p-6 text-center flex flex-grow flex-col">
                <div class="flex justify-between items-center mb-2 font-bold">
                    <h3 class="text-slate-800 text-lg">${f.name}</h3>
                    <span style="color: ${theme}">$${f.price}</span>
                </div>
                <p class="text-slate-400 text-[10px] mb-6 flex-grow italic line-clamp-2">${f.desc}</p>
                <button onclick="addHToCart('${f.name}')" class="w-full py-4 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest active:scale-95 transition" style="background: ${theme}">Order Now</button>
            </div>
        </div>
    `).join('');
}

function addHToCart(name) {
    h_cartCount++;
    document.getElementById('h-badge').innerText = h_cartCount;
    document.getElementById('h-bar-count').innerText = h_cartCount;
    document.getElementById('h-cart-bar').classList.remove('translate-y-32');
}

function handleHSearch(q) {
    let items = [];
    if(h_currentMode === "all") {
        Object.keys(heritageDatabase).forEach(k => items = [...items, ...heritageDatabase[k].foods]);
    } else {
        items = heritageDatabase[h_currentMode].foods;
    }
    const filtered = items.filter(f => f.name.toLowerCase().includes(q.toLowerCase()));
    renderHGrid(filtered, h_currentMode === "all" ? "#1e1b4b" : heritageDatabase[h_currentMode].theme);
}