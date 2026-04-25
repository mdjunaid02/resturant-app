const menuDiv = document.getElementById("menu");
const orderBtn = document.getElementById("orderBtn");
let menuData=[];

async function getMenu() {
    try{
        const res=await fetch("https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json");
        const data =await res.json();

        menuData=data;

        menuDiv.innerHTML="";

        data.forEach(function(item){
            const card=document.createElement("div");
            card.className="food-item";

            card.innerHTML=`
                <img src="${item.imgSrc}" width="120" />
                <h3>${item.name}</h3>
                <p>$${item.price}</p>
            `;

            menuDiv.appendChild(card);
        });

    }catch (err){
        console.log("Error", err);
    }
}

function TakeOrder(menuData){
    return new Promise(function(resolve){

        setTimeout(function(){

            const burgers=menuData.filter(function(item){
                return item.name.toLowerCase().includes("burger");
            });

            const order={
                items:[]
            };

            for(let i=0;i<3;i++){
                const randomIndex=Math.floor(Math.random()*burgers.length);
                order.items.push(burgers[randomIndex]);
            }

            console.log("Order Taken:", order);

            resolve(order);

        }, 2500);
    });
}

function orderPrep(){
    return new Promise(function(resolve){
        setTimeout(function(){
            const status={
                order_status: true,
                paid: false
            };
            console.log("order Prepaid:",status);

            resolve(status);
        },1500);
    }); 
}

function payOrder(){
    return new Promise(function(resolve){
        setTimeout(function(){
            const payment={
                order_status: true,
                paid: true
            };
            console.log("Payment Done:", payment);
            resolve(payment);
        },1000);
    });
}

function thankyoufun(){
    alert("Thank You for eating with us today!");
}

orderBtn.addEventListener("click", function(){
    
    TakeOrder(menuData)
    .then(function(order){
        return orderPrep();
    })
    .then(function(status){
        return payOrder();
    })
    .then(function(payment){
        if(payment.paid){
            thankyoufun();
        }
    });
});

window.onload=getMenu;