
const fevorites=JSON.parse(localStorage.getItem(getCurrentUser().name));
const main=document.querySelector("main");
const products2=JSON.parse(localStorage.getItem("products"));
let is_there_details=false;
Object.keys(products2).forEach(key=>
{
    products2[key].forEach(p=>
    {
        if(fevorites?.includes(p.id))
        {
            createCard(p,"","buyer");
            is_there_details=true;
        }

    }   
    )
}
);
if(!is_there_details)
    main.innerText="לא נמצאו פריטים תואמים..."