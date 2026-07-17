const chooseCategory=document.querySelectorAll(".category-item");
const form=document.querySelector("form");
let checkedCategory=null;
let user=JSON.parse(localStorage.getItem("currentUser"));
chooseCategory.forEach((category)=>
{
    category.addEventListener("click",(e)=>
    {
        chooseCategory.forEach((c)=>
        {
            c.classList.remove("active");
        })
        category.classList.add("active");
        checkedCategory=category.dataset.category;
        console.log(typeof(checkedCategory));
       
    })
})


form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const formData=new FormData(form);
    const data=Object.fromEntries(formData);
    let countOfProducts=JSON.parse(localStorage.getItem("count_of_product"));
    countOfProducts=countOfProducts+1;
    localStorage.setItem("count_of_product",JSON.stringify(countOfProducts))
    data.id=countOfProducts;
    data.seler=JSON.parse(localStorage.getItem("currentUser"));
    data.status="w";
    data.date=new Date().toISOString().split('T')[0];
    addProduct(checkedCategory||"electronics",data);
    alert("יופי המודעה שלכם תכנס מייד ללוח המודעות הראשי:)");
    location.href="user.html";
    
})




