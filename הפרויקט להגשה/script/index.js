
const enterLikeMenager = document.querySelector("#enterLikeMenager");
const oldCustomer = document.querySelector("#oldCustomer");
const newCustomer = document.querySelector("#newCustomer");
const guest = document.querySelector("#guest");

enterLikeMenager.addEventListener("click", () => {

    location.href = "pages/enterLikeOldCustomer.html?type=menager"
})

oldCustomer.addEventListener("click", () => {

    location.href = "pages/enterLikeOldCustomer.html?type=customer"
})
newCustomer.addEventListener("click", () => {

    location.href = "pages/register.html"
})
guest.addEventListener("click", () => {

    location.href = "pages/category.html?category=all";
    localStorage.removeItem("currentUser");
})


const clockElement = document.querySelector("p");
const clock = setInterval(() => {

    const now = new Date();
    clockElement.textContent = now.toLocaleString('he-IL');

}
    , 0);