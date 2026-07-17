const userName=document.querySelector("#userName");
userName.innerText=" "+getCurrentUser().name;
//הוספת מוצר 
const addNewItem=document.querySelectorAll(".newItem");
addNewItem.forEach(a=>
{
    a.addEventListener("click",()=>
    {
        location.href="addNewProduct.html";
    })
}
)
//חזרה לכל המוצרים
const toAllProducts=document.querySelector(".toAllProducts");
toAllProducts.addEventListener("click",()=>
{
    location.href="category.html?category=all";
})
//למוצרים שלי
const toMyProducts=document.querySelector("#toMyProducts");
toMyProducts.addEventListener("click",()=>
{
    location.href="myProducts.html";
}
)
//מועדפים
const myFevorites=document.querySelector("#myFevorites");
myFevorites.addEventListener("click",()=>
{
    location.href="myFevorites.html";

})
//פרופיל
const myProfil=document.querySelector("#myProfil");
myProfil.addEventListener("click",()=>
{
    location.href="myProfil.html";
})


const chat=document.querySelector("#chat");
chat.addEventListener("click",()=>
{
    location.href="chat.html";
})

