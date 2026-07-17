
const search= new URLSearchParams(location.search);
const category=search.get("category");


const connected=document.querySelector("#connected");
connected.addEventListener("click",()=>
{
    location.href="register.html";
})
const personalArea=document.querySelector("#personalArea");
if(getCurrentUser()==null)
{
    personalArea.disabled=true;
    personalArea.style.opacity="0.3";
}
personalArea.addEventListener("click",()=>
{
    location.href="user.html";
})

const main=document.querySelector("main");
const searchInput=document.querySelector("#searchInput");
const searchinForm=document.querySelector("#searchinForm");
let is_there_details
searchinForm.addEventListener("input",(event)=>
{
    event.preventDefault();
    main.innerText="";
    setCardsOnPage(searchInput.value); 
    if(!is_there_details)
        main.innerText="לא נמצאו פריטים תואמים..."   
}
)
const setCardsOnPage=(value)=>
{
    is_there_details=false;
    const products=JSON.parse(localStorage.getItem("products"));
    if(category=="all"||null)
    {
        
        Object.keys(products).forEach(category=>
    
        {
            products[category]?.forEach(product=>
            {
             if(product.status=="a"&&(product.name.includes(value)||product.description.includes(value)))
                {
                    createCard(product,"","buyer");
                    is_there_details=true;
                }

            })
        })

    }
    else
    {
        const productsOfThisCategory=products[category];
        productsOfThisCategory?.forEach(product=>
            {
                if(product.status=="a"&&(product.name.includes(value)||product.description.includes(value)))
                    {
                        createCard(product,"","buyer");
                        is_there_details=true;
                    }
            });
    }

}

setCardsOnPage("");
if(!is_there_details)
    main.innerText="לא נמצאו פריטים תואמים..."