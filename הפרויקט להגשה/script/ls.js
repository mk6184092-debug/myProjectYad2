const addAllDataToLs=()=>
{

    if(localStorage.getItem("count_of_product")==null)
    {
        localStorage.setItem("count_of_product",JSON.stringify(100));
    }
    if(localStorage.getItem("users")==null)
    {
        localStorage.setItem("users",JSON.stringify(users));
    }
    if(localStorage.getItem("products")==null)
    {
        localStorage.setItem("products",JSON.stringify(products));
    }
    if(localStorage.getItem("messeges")==null)
    {
        localStorage.setItem("messeges",JSON.stringify(messeges));
    }
    if(localStorage.getItem("conversations")==null)
    {
        localStorage.setItem("conversations",JSON.stringify(conversations));
    }
}
addAllDataToLs();

const addUser=(user)=>
{
    let users=JSON.parse(localStorage.getItem("users"));
    users.push(user);
    localStorage.setItem("users",JSON.stringify(users));
}
const getProducts=()=>
{
    return JSON.parse(localStorage.getItem("products"));
}
const setProducts=(products)=>
{
    localStorage.setItem("products",JSON.stringify(products));
}

const addProduct=(category,product)=>
{
    let products=JSON.parse(localStorage.getItem("products"));
    products[category].push(product);
    localStorage.setItem("products",JSON.stringify(products));
}

const removeProduct=(p)=>
{
    const allProducts=getProducts();
    Object.keys(allProducts).forEach(key=>
        allProducts[key]=allProducts[key].filter(product=>product.id!=p.id)
    )
    localStorage.setItem("products",JSON.stringify(allProducts));
}

const updateProductStatus=(productId,newStatus)=>
{
    const products=getProducts();
    Object.keys(products||{}).forEach(category=>
    {
        products[category].forEach(p=>
        {
            if(p.id==productId)
            {
                p.status=newStatus;
            }
        }
        )
    }
    )
    setProducts(products);
    
}
const findUser=(name,password)=>
{
    const users=JSON.parse(localStorage.getItem("users"));
    user=users.find(a=>a.name==name&&a.password==password);
    if(user)
        return true;
    return false;
}
const returnUser=(name,password)=>
{
    const users=JSON.parse(localStorage.getItem("users"));
    return users.find(user=>user.name==name&&user.password==password)||null;

}
const setCurrentUser=(currentUser)=>
{
    localStorage.setItem("currentUser",JSON.stringify(currentUser));
}
const getCurrentUser=()=>
{
    return JSON.parse(localStorage.getItem("currentUser"));
}

const getUsers=()=>
{
    return JSON.parse(localStorage.getItem("users"));
}
const setUsers=(users)=>
{
    localStorage.setItem("users",JSON.stringify(users))
}

const getUserDisplayName=(user)=>
{
    return user?.name|| "";
}

const isExistsUserName=(userName, ignoredUser = null)=>
{
    const users=JSON.parse(localStorage.getItem("users"));
    const normalizedUserName = (userName || "").trim();

    return users.some(user => {
        const existingName = getUserDisplayName(user);
        if (existingName !== normalizedUserName) {
            return false;
        }

        if (!ignoredUser) {
            return true;
        }

        const ignoredName = getUserDisplayName(ignoredUser);
        return existingName !== ignoredName || user.password !== ignoredUser.password;
    });
}
const add_conversation=(name_from,name_to)=>
{
    const all_conversations=JSON.parse(localStorage.getItem("conversations"));
    let is_there=false;
    all_conversations.forEach(c=>
    {
        if((c.name_from==name_from&&c.name_to==name_to)||(c.name_from==name_to&&c.name_to==name_from))
            is_there=true;
    }
    )
    if(is_there==false)
    {
        all_conversations.push({name_from:name_from,name_to:name_to});
        localStorage.setItem("conversations",JSON.stringify(all_conversations));
    }

}
const addMessege=(name_from,name_to,messege,date)=>
{
    const messeges=JSON.parse(localStorage.getItem("messeges"));
    messeges.push({name_from:name_from,name_to:name_to,messege:messege,date:date});
    localStorage.setItem("messeges",JSON.stringify(messeges));
}
const getMesseges=()=>
{
    return JSON.parse(localStorage.getItem("messeges"));
}
const getConversations=()=>
{
    return JSON.parse(localStorage.getItem("conversations"));
}

/*פונקציה שלא קשורה לls אך משותפת לכמה דפים ולכן נמצאת כאן*/
const createCard = (p, status = "", user = "",category=null) => {
    const card = document.createElement("div");
    card.className = 'ad-card';
    main.append(card);

    const img_div = document.createElement("div");
    img_div.className = "ad-img-wrap";
    card.append(img_div);
    const img = document.createElement("img");
    img.className = "ad-img";
    img_div.append(img);
    img.src = p.img;
    const div2 = document.createElement("div");
    div2.className = "ad-badges";
    img_div.append(div2);

    const span1 = document.createElement("span");
    span1.className = "badge badge-cat";
    span1.textContent = status;
    div2.append(span1);


    const body = document.createElement("div");
    body.className = "ad-body";
    card.append(body);
    const h2 = document.createElement("h2");
    h2.className = "ad-title";
    h2.textContent = p.name;
    body.append(h2);
    const p1 = document.createElement("p");
    p1.className = "ad-desc";
    p1.textContent = p.description;
    body.append(p1);
    const p2 = document.createElement("p");
    p2.className = "ad-price";
    p2.textContent = p.price + "₪";
    body.append(p2);

    const div3 = document.createElement("div");
    div3.className = "ad-actions";
    body.append(div3);


    if (user == "user") {
        const editBtn = document.createElement("button");
        editBtn.className = "btn btn-sec";
        editBtn.textContent = "ערוך מודעה";
        div3.append(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-dan";
        deleteBtn.textContent = "הסר מודעה";
        div3.append(deleteBtn);


        editBtn.addEventListener("click", () => {
            const modal = document.querySelector(".modal");
            document.body.style.pointerEvents = "none";
            document.body.style.overflow = "hidden";
            modal.classList.add('active');
            document.querySelector("#edit-id").value = p.id;
            // document.querySelector("#edit-cat").value = key;
            document.querySelector("#edit-title").value = p.name;
            document.querySelector("#edit-desc").value = p.description;
            document.querySelector("#edit-price").value = p.price;

            const saveBtn = document.querySelector("#save-btn");
            saveBtn.type = "button";
            const cancelBtn = document.querySelector("#cancel-btn");
            cancelBtn.addEventListener("click", () => {
                document.body.style.pointerEvents = "auto";
                document.body.style.overflow = "auto";
                modal.classList.remove('active');
            })
            saveBtn.addEventListener("click", () => {

                removeProduct(p);
                p.name = document.querySelector("#edit-title").value;
                p.description = document.querySelector("#edit-desc").value;
                p.price = document.querySelector("#edit-price").value;
                p.status="w";
                addProduct(category,p);
                // localStorage.setItem("products", JSON.stringify(products));
                document.body.style.pointerEvents = "auto";
                document.body.style.overflow = "auto";
                modal.classList.remove('active');
                location.href = "myProducts.html";

            })
        })
        deleteBtn.addEventListener("click",()=>
        {
            removeProduct(p);
            location.reload();
        })

    }
    if(user=="menager")
    {
        const approveBtn=document.createElement("button");
        approveBtn.className="btn btn-suc";
        approveBtn.textContent="אשר מודעה";
        div3.append(approveBtn);

        // const editBtn=document.createElement("button");
        // editBtn.className="btn btn-sec";
        // editBtn.textContent="ערוך מודעה";
        // div3.append(editBtn);

        const deleteBtn=document.createElement("button");
        deleteBtn.className="btn btn-dan";
        deleteBtn.textContent="מחק מודעה";
        div3.append(deleteBtn);


        approveBtn.addEventListener("click",()=>{
            updateProductStatus(p.id, "a");
            location.reload();
            
        });
        deleteBtn.addEventListener("click",()=>
        {
            updateProductStatus(p.id, "r");
            location.reload();
        })
    
    }
    if(user=="buyer")
    {
        const more_detailsBtn=document.createElement("button");
        more_detailsBtn.className="btn btn-prm";
        more_detailsBtn.textContent="פרטים נוספים";
        div3.append(more_detailsBtn);
        


        const fevoriteBtn=document.createElement("button");
        fevoriteBtn.className="btn btn-sec";
        fevoriteBtn.textContent=JSON.parse(localStorage.getItem(getCurrentUser()?.userName))?.find(x=>x==p.id)?"הסר מהמועדפים":"הוסף למועדפים";
        div3.append(fevoriteBtn);

        if(getCurrentUser()==null)
        {
            fevoriteBtn.disabled=true;
            fevoriteBtn.style.opacity="0.3";
        }

        more_detailsBtn.addEventListener("click",()=>
        {
            location.href="card.html?id="+p.id;
        })

    fevoriteBtn.addEventListener("click",()=>
    {
        if(fevoriteBtn.innerText=="הוסף למועדפים"&&localStorage.getItem("currentUser")!=null)
        {
            fevoriteBtn.innerText="הסר מהמועדפים";
            if(!localStorage.getItem(getCurrentUser().userName))
                localStorage.setItem(getCurrentUser().userName,JSON.stringify([p.id]));
            else
            {
                let fevorites=JSON.parse(localStorage.getItem(getCurrentUser().userName));
                fevorites.push(p.id);  
                localStorage.setItem(getCurrentUser().userName,JSON.stringify(fevorites)); 
            }


        }
        else
        {
            fevoriteBtn.innerText="הוסף למועדפים";
            let fevorites=JSON.parse(localStorage.getItem(getCurrentUser().userName));
            fevorites = fevorites.filter(id => id !== p.id);
            localStorage.setItem(getCurrentUser().userName,JSON.stringify(fevorites));
        }
        location.reload();
    })
    }

    
  
    

}