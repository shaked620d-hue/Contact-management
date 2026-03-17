
const contactList = [
  { name: "אברהם לוי", phone: "050-1234567" },
  { name: "יצחק כהן", phone: "052-9876543" },
  { name: "משה ישראלי", phone: "054-1112223" },
  { name: "דוד מזרחי", phone: "053-4445556" },
  { name: "שמואל פרץ", phone: "058-7778889" },

];

const el = {
    form: document.querySelector('form')
};

el.form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    const name = el.form.elements['name'].value;
    const tel = el.form.elements['tel'].value;

    const newcontactP = {
        name: name,
        phone: tel
    };

    contactList.push(newcontactP);

el.form.reset();
PrintArray();
});


function checkTel(event)
{
    const char = event.key;
    if((char<'0'||char>'9')&&char!='-'&& char !== 'Backspace')
        event.preventDefault();

}

function PrintArray()
{
    let ul = document.getElementById('contacts');
    ul.innerHTML = "";
    for(let i = 0; i< contactList.length; i++)
    {
        ul.innerHTML+=`<li>שם: ${contactList[i].name} , טלפון: ${contactList[i].phone}</li>`
    }
}

PrintArray();
