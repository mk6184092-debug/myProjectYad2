




const thisUser = getCurrentUser();

const main = document.querySelector("main");
let is_there_details=false;

const getProductsForUser = (products) => {
    Object.keys(products).forEach(key => {
        products[key]?.forEach(p => {
            if (p.seler.name == (thisUser.name)) {
                
                let status=p.status=="w"?"ממתין לאישור":p.status=="a"?"אושר":p.status=="r"?"לא אושר":"נמכר";
                createCard(p,status,"user",key);
                is_there_details=true;

            }
        })
    }
    )
}

getProductsForUser(getProducts());

if(!is_there_details)
    main.innerText="...לא נמצאו פריטים תואמים";

