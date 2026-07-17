alert(" העמוד עדין בבניה ... הוא לא עובד כמו שצריך");
const msg_list = document.querySelector(".msg-list");
const chat_list = document.querySelector(".chat-list");
const badge_count = document.querySelector(".badge-count");
let count = 0;
const userName = getCurrentUser().name;
let all_messeges = getMesseges();
const all_conversations = getConversations();
const btn_send = document.querySelector(".btn-send");
const chat_input = document.querySelector(".chat-input")


const reply = (from, messege, to, date) => {
    const div = document.createElement("div");
    msg_list.append(div);
    if (from == userName) {
        div.classList = "msg msg-out";
    }
    else {
        div.classList = "msg msg-in";
    }
    div.innerText = messege;
    const span = document.createElement("span");
    div.append(span);
    span.classList = "msg-time";
    span.innerText = date;

}
const show_messeges = (name_from, name_to) => {
    msg_list.innerText = "";
    all_messeges.forEach(m => {

        if ((m.name_from == name_from && m.name_to == name_to) || (m.name_to == name_from && m.name_from == name_to)) {
            reply(m.name_from, m.messege, m.name_to, m.date)
        }


    })
}
const show_conversation = (name_from, name_to) => {
    const li = document.createElement("li");
    li.classList = "chat-item";
    chat_list.append(li);
    const avatar = document.createElement("div");
    avatar.classList = "avatar";
    li.append(avatar);
    avatar.innerText = name_from == userName ? name_to[0] : name_from[0];

    const chat_info = document.createElement("div");
    chat_info.classList = "chat-info";
    li.append(chat_info);
    chat_info.innerText = name_from == userName ? name_to : name_from;

    li.addEventListener("click", () => {
        
        show_messeges(name_from, name_to)
        btn_send.onclick=()=> {
            addMessege(userName, name_from==userName?name_to:name_from, chat_input.value, new Date().toLocaleString('he-IL'))
            all_messeges=getMesseges();
            show_messeges(name_from, name_to);
            chat_input.value="";
            
        }
        
    })


}

all_conversations.forEach(c => {
    if (c.name_from == userName || c.name_to == userName) {
        show_conversation(c.name_from, c.name_to);
        count++
    }
}
)

badge_count.innerText = count + " " + "שיחות חדשות";
