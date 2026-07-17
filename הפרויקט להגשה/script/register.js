const form=document.querySelector("form");
form.addEventListener("submit",(event)=>{
   
    document.querySelector("#not_valid_userName").innerText="שם משתמש לא תקין";
    document.querySelector("#not_valid_userName").style.display="none";
    document.querySelector("#not_valid_email").style.display="none";
    document.querySelector("#not_valid_phone").style.display="none";
    event.preventDefault();
    const formData=new FormData(form);
    const data=Object.fromEntries(formData);

    if(isExistsUserName(data.name))
    {
        document.querySelector("#not_valid_userName").style.display="block";
        document.querySelector("#not_valid_userName").innerText="שם משתמש כבר קיים";

        return;
    }

    if(!userNameRejex.test(data.name))
    {
        document.querySelector("#not_valid_userName").style.display="block";
         return;
    }

    if(!emailRejex.test(data.email))
    {
        document.querySelector("#not_valid_email").style.display="block";
         return;
    }

    if(!phoneRejex.test(data.phone))
    {
        document.querySelector("#not_valid_phone").style.display="block";
         return;
    }
    addUser(data);
    localStorage.setItem("currentUser",JSON.stringify(data));
    location.href="user.html";
    
})

