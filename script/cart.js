import { food_list } from "./data.js";

document.querySelector('.cart').innerText = JSON.parse(localStorage.getItem('cart_list')).length;
let food_card = document.querySelector('.food_card');
let food_data =  JSON.parse(localStorage.getItem('cart_list'));
console.log(food_data);

function displayFood() {
    food_data.forEach(element => {
        let data = food_list.find((e,index)=>element.id==index);
        console.log(data);
         food_card.innerHTML+=`   <div class="bg-white px-10 py-5 w-full flex justify-between items-center mb-5">
                <div class="flex items-center">
                    <div>
                        <div class="w-[100px] h-[100px]">
                            <img src="/images/${data.img}" class="w-full h-full object-cover" alt="">
                        </div>
                    </div>
                    <div class="mt-1 ml-10">
                        <p class="font-medium text-xl">${data.name}</p>
                        <p class="text-sm pr-5 pt-1">${data.indgredients}</p>
                        
                        <div class="flex pt-5">
                            <button class="py-1 px-3 border border-gray-200 bg-gray-100 text-xl cursor-pointer">-</button>
                            <p class="py-1 px-5 border border-gray-200">${element.qty}</p>
                            <button class="py-1 px-3 border border-gray-200 bg-gray-100 text-xl cursor-pointer">+</button>
                        </div>
                    </div>
                </div>
                <div class="text-center">
                    <p class="mt-2 text-md font-normal">${element.qty} x ${data.price}</p>
                    <p class="mt-1 text-lg font-medium"><i class='fa fa-indian-rupee'></i>${element.qty * data.price}</p>
                    <button class="bg-red-500 px-3 py-1 text-white rounded-sm mt-2"><i class="fa fa-trash"></i>
                        Remove</button>
                </div>
            </div>`;
    });
   
}
displayFood();
let bill_summary = document.querySelector('.bill_summary');

function displayBillSummary() {
    let total_amt = 0;
    food_data.forEach(e=>{
        let data = food_list.find((element,index)=>e.id==index);
        total_amt+=Number(e.qty)*Number(data.price);
    });
    bill_summary.innerHTML+= ` <div class="flex justify-between gap-2">
                <p>Price (${food_data.length} items)</p>
                <p><i class='fa fa-indian-rupee'></i>${total_amt}</p>
            </div>
              <div class="flex justify-between gap-2 py-5">
                <p>Tax</p>
                <p> 18%</p>
            </div>
            <div class="flex justify-between gap-2 pt-5 pb-2">
                <p class="font-bold text-lg">Total Amount</p>
                <p class='font-bold'> <i class='fa fa-indian-rupee'></i>${total_amt+Math.floor(total_amt*0.18)}</p>
            </div>
            <div class="mt-1">
                <a href="bill.html?total_bill=${total_amt+Math.floor(total_amt*0.18)}" class="block w-full text-center bg-green-500 py-2 text-white font-medium cursor-pointer hover:scale-105 duration-300">Place Order</button>
            </div>`
}

displayBillSummary();
