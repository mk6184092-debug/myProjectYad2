const all_users=document.querySelector("#all_users");
all_users.addEventListener("click",()=>
{
    location.href="all_users.html"
})

const all_ads=document.querySelector("#all_ads");
all_ads.addEventListener("click",()=>
{
    location.href="waitingForApproval.html"
})

const inDevelop=document.querySelectorAll(".inDevelop");
inDevelop.forEach(x=>x.addEventListener("click",()=>
{
    location.href="inDevelop.html";
}))