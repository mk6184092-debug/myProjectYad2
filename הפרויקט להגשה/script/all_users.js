const all_users =getUsers();
const table=document.querySelector("table");
const thead=document.querySelector("thead");
let count_of_users=0;
const total_count=document.querySelector("#total-count");
all_users.map(user=>
{
    count_of_users++;



    
    const tr=document.createElement("tr");
    thead.append(tr);
    
    const td_name=document.createElement("td");
    td_name.innerText=user.name;
    tr.append(td_name);

    const td_email=document.createElement("td");
    td_email.innerText=user.email;
    tr.append(td_email);


    const td_phone=document.createElement("td");
    td_phone.innerText=user.phone;
    tr.append(td_phone);

    const td_password=document.createElement("td");
    td_password.innerText=user.password;
    tr.append(td_password);


    const edit=document.createElement("button");
    edit.innerText="עריכה";
    edit.className="btn";
    edit.classList.add("btn-sec");
    tr.append(edit);

}
)
total_count.innerText=count_of_users;