const search = new URLSearchParams(location.search);
const id = search.get("id");

const searching_seller_phone = (seller_name) => {
    const seller = getUsers().find(user => user.name == seller_name);
    return seller.phone;

}

const itemPrice = document.querySelector("#itemPrice");
const itemTitle = document.querySelector("#itemTitle");
const itemDescription = document.querySelector("#itemDescription");
const sellerName = document.querySelector("#sellerName");
const seler_short_name = document.querySelector("#seler_short_name");
const productImg = document.querySelector("#productImg");
let product;
const all_products = getProducts();
Object.keys(all_products).forEach(key => {
    product = all_products[key].find(p => p.id == id);
    if (product) {
        itemPrice.innerText = product.price;
        itemTitle.innerText = product.name;
        itemDescription.innerText = product.description;
        sellerName.innerText = product.seler.name;
        seler_short_name.innerText = product.seler.name;
        productImg.src = product.img;
        return;
    }
}
)


const sellerPhone = document.querySelector("#sellerPhone");
sellerPhone.addEventListener("click", () => {
    const phone = searching_seller_phone(sellerName.innerText);
    alert(phone);
})

const btn_chat = document.querySelector("#btn_chat")
btn_chat.addEventListener("click", () => {
    const chatContainer = document.querySelector("#chatContainer");
    chatContainer.classList.toggle("open-chat");

})

const send_messege = document.querySelector("#send_messege");
send_messege.addEventListener("click", () => {

    const text = document.querySelector("#chatMessageInput");
    if (text.value != "") {
        add_conversation(getCurrentUser()?.name || "guest",sellerName.innerText, text.value);
        addMessege(getCurrentUser()?.name || "guest", sellerName.innerText, text.value, new Date().toLocaleString('he-IL'));
        text.value = "";
    }
    chatContainer.classList.toggle("open-chat");
})


