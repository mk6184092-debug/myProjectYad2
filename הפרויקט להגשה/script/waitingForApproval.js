const all_products=getProducts();

const main=document.querySelector("main");

let count_of_waiting_for_approval=0;

Object.keys(all_products).forEach(key=>
{
    all_products[key].forEach(p=>
    {
        if(p.status=="w")
        {
            count_of_waiting_for_approval++;
            createCard(p,key,"menager");
        }
    })
})
const pending_count=document.querySelector("#pending-count");
pending_count.innerText=count_of_waiting_for_approval;