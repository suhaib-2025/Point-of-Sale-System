import { type } from "./data.js";
import { category_list } from "./data.js";
import { food_list } from "./data.js";

let filter = document.querySelector('.filter');
let category = document.querySelector('.category');
let menus = document.querySelector('.food_list');
let cart_count = document.querySelector('.cart_count');
let selectFilter = { typeId: null, categoryId: null };

// Load cart from localStorage (or empty array)
let counter = JSON.parse(localStorage.getItem('cart_list')) || [];
cart_count.innerText = counter.length;

// Populate filters
type.forEach(e => {
    filter.innerHTML += `<option class='capitalize' value="${e.id}">${e.title}</option>`;
});

category_list.forEach(e => {
    category.innerHTML += `<option class='capitalize' value="${e.id}">${e.title}</option>`;
});

filter.addEventListener('change', () => {
    selectFilter = { ...selectFilter, typeId: Number(filter.value) }
    display_food(selectFilter.typeId, selectFilter.categoryId);
});

category.addEventListener('change', () => {
    selectFilter = { ...selectFilter, categoryId: Number(category.value) }
    display_food(selectFilter.typeId, selectFilter.categoryId);
});

function display_food(typeId, categoryId) {
    let food_list_data = food_list;

    // Filter by both type and category
    if (categoryId && typeId) {
        food_list_data = food_list.filter(e => e.category == categoryId && e.type == typeId);
    } else if (categoryId) {
        food_list_data = food_list.filter(e => e.category == categoryId);
    } else if (typeId) {
        food_list_data = food_list.filter(e => e.type == typeId);
    }

    let html = food_list_data.map((e, index) => {
        let itemInCart = counter.find(item => item.id === index);
        let qty = itemInCart ? itemInCart.qty : 0;
        return `
            <div class="border border-gray-300 rounded-md">
                <div class="h-[180px] w-full bg-gray-50 rounded-md">
                    <img src="./images/${e.img}" class="h-full object-contain w-full p-2" alt="">
                </div>
                <div class="px-5 py-5 flex justify-between">
                    <div>
                        <p class="font-medium">${e.name}</p>
                        <p class="text-xs pr-5 pt-2">${e.indgredients}</p>
                    </div>
                    <div>
                        <p class="bg-yellow-200 px-2 text-center font-medium">Rs. ${e.price}</p>
                        <div class="flex pt-3">
                            <button class="py-1 px-3 border border-gray-200 bg-gray-100 text-xl cursor-pointer decrement">-</button>
                            <p class="py-1 px-3 border border-gray-200 qty">${qty}</p>
                            <button class="py-1 px-3 border border-gray-200 bg-gray-100 text-xl cursor-pointer increment">+</button>
                        </div>
                    </div>
                </div>
                <div class="text-center pb-5 pt-2">
                   <a href="cart.html"> <button class="bg-[#72ff6b] text-white rounded-md px-7 py-2 hover:scale-105 duration-300 cursor-pointer add_cart_btn">Add To <i class="ml-2 fa fa-cart-shopping"></i> </button></a>
                </div>
            </div>
        `;
    }).join('');

    menus.innerHTML = html;

    // Rebind event listeners after rendering
    bindCartButtons();
}

function addToCart() {
    localStorage.setItem('cart_list', JSON.stringify(counter));
}

function incermentQty(foodId) {
    const existingIndex = counter.findIndex(item => item.id === foodId);
    if (existingIndex !== -1) {
        counter[existingIndex].qty += 1;
    } else {
        counter.push({ id: foodId, qty: 1 });
    }
    addToCart();
    return counter.find(item => item.id === foodId).qty;
}

function decrementQty(foodId) {
    const existingIndex = counter.findIndex(item => item.id === foodId);
    if (existingIndex !== -1) {
        counter[existingIndex].qty -= 1;
        if (counter[existingIndex].qty <= 0) {
            counter.splice(existingIndex, 1);
        }
    }
    addToCart();
    return counter.find(item => item.id === foodId)?.qty || 0;
}

function bindCartButtons() {
    let foodQty = document.querySelectorAll('.qty');

    document.querySelectorAll('.increment').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            let qty = incermentQty(index);
            foodQty[index].innerText = qty;
            cart_count.innerText = counter.length;
        });
    });

    document.querySelectorAll('.decrement').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            let qty = decrementQty(index);
            foodQty[index].innerText = qty;
            cart_count.innerText = counter.length;
        });
    });
}

// Initial render
display_food(null, null);