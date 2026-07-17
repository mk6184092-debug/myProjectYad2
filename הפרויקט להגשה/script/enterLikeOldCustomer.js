const form=document.querySelector("form");
const search= new URLSearchParams(location.search);
const type=search.get("type");
const is_menager=(type)=>
{
    if(type=="menager")
    {
        document.querySelector("h1").innerText="שלום מנהל המערכת"
        document.querySelector(".switch-to-register").innerText="";
        document.querySelector("label").innerText="שם מנהל *";
        document.querySelector("#name").placeholder="הקלד שם מנהל";
    }

}
is_menager(type);

form.addEventListener("submit",(event)=>
{
    
    event.preventDefault();
    const formData=new FormData(form);
    const data=Object.fromEntries(formData);
    if(type=="menager")
    {
        if(data.name==menager.name&&data.password==menager.password)
        {
            location.href="menager.html";
        }
        else{
            const flag=confirm("אחד או יותר מהנתונים שהזנת שגויים,רוצה לנסות שוב?");
            if(!flag)
                location.href="../index.html";

        }
    }
    else if(type=="customer")
    {
        if(findUser(data.name,data.password))
        {
            localStorage.setItem("currentUser",JSON.stringify(returnUser(data.name,data.password)));
            location.href="user.html";
        }
        else{
            const flag=confirm("אחד או יותר מהנתונים שהזנת שגויים,רוצה לנסות שוב?");
            if(!flag)
                location.href="../index.html";

        }



    }


})