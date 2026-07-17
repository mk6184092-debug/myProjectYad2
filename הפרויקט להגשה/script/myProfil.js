let thisUser=getCurrentUser();
const form=document.querySelector("form");
const nameInput=document.querySelector("#name");
const emailInput=document.querySelector("#email");
const passwordInput=document.querySelector("#password");
const phoneInput=document.querySelector("#phone");
const a=document.querySelector("a");
a.href="user.html";

nameInput.value=thisUser.name;
emailInput.value=thisUser.email;
passwordInput.value=thisUser.password;
phoneInput.value=thisUser.phone;

const togglePasswordBtn=document.querySelector("#togglePasswordBtn")
togglePasswordBtn.addEventListener("click",()=>
{
    passwordInput.type=passwordInput.type=="password"?"text":"password";
})
form.addEventListener("submit",(e)=>
{
    e.preventDefault();
    let allUsers=getUsers();
    const currentUserName =thisUser?.name || "";

    if(isExistsUserName(nameInput.value, thisUser))
    {
        alert("שם משתמש כבר קיים במערכת השינויים לא יישמרו.");
        nameInput.value=currentUserName;
        return;
    }
    if(!userNameRejex.test(nameInput.value))
    {
        alert("שם משתמש לא תקין")
        return;
    }
    if(!emailRejex.test(emailInput.value))
    {
        alert("כתובת אימייל לא תקינה")
        return;
    }
    if(!phoneRejex.test(phoneInput.value))
    {
        alert("מספר טלפון לא תקין")
        return;
    }
    if(passwordInput.value.length<6)
    {
        alert("סיסמה קצרה מידי נדרשים לפחות 6 תווים");
        return;
    }

    let userToUpdate=allUsers.find(user=>
        (user.name) == currentUserName && user.password == thisUser.password
    );

    if(!userToUpdate)
    {
        alert("המשתמש לא נמצא במערכת.");
        return;
    }

    const newUserName = nameInput.value.trim();
    userToUpdate.userName = newUserName;
    userToUpdate.name = newUserName;
    userToUpdate.email = emailInput.value;
    userToUpdate.password = passwordInput.value;
    userToUpdate.phone = phoneInput.value;
    setUsers(allUsers);
    setCurrentUser(userToUpdate);
    thisUser=getCurrentUser();
    alert("השינויים נשמרו במערכת");

})