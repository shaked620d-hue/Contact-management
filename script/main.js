import { addContact,render } from "./db.js";
const el = {
    form: document.querySelector('form'),
    telInput: document.getElementById('tel')
};

el.form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    const name = el.form.elements['name'].value;
    const tel = el.form.elements['tel'].value;
    if (name.trim() === "" || tel.trim() === "") return;
    
    addContact(name,tel);

el.form.reset();

const oldList = document.getElementById('contacts');
const newList = render();
oldList.replaceWith(newList);
});


el.telInput.addEventListener('keydown',(event) => 
{
    const char = event.key;
    const allowedSpecialKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Enter'];
    const isSpecialKey = allowedSpecialKeys.includes(char);
    if((char<'0'||char>'9')&&char!='-'&& !isSpecialKey)
        event.preventDefault();

}
);

//function PrintArray()
//{
//    let ul = document.getElementById('contacts');
//    ul.innerHTML = "";
//    for(let i = 0; i< contactList.length; i++)
//    {
//        ul.innerHTML+=`<li>שם: ${contactList[i].name} , טלפון: ${contactList[i].phone}</li>`
//    }
//}
//
document.addEventListener('DOMContentLoaded', () => {
    const initialList = render();
    const placeholder = document.getElementById('contacts');
    if (placeholder) placeholder.replaceWith(initialList);
});
