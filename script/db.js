const contactList = [
  {id: 1, name: "אברהם לוי", phone: "050-1234567", category: "" },
  {id: 2,name: "יצחק כהן", phone: "052-9876543" , category: "" },
  {id: 3, name: "משה ישראלי", phone: "054-1112223" , category: "" },
  {id: 4, name: "דוד מזרחי", phone: "053-4445556" , category: "" },
  {id: 5, name: "שמואל פרץ", phone: "058-7778889" , category: "" },

];

let nextId = 6;

export function addContact(name,phone)
{
    const newContact = {id: nextId++,name,phone,category: ""};
    contactList.push(newContact);
}

export function render()
{
    const container = document.createElement('ul')
    container.id = 'contacts';
   
    contactList.forEach(contact => {
        const item = document.createElement('li');
        item.className = 'contact-item';

 item.innerHTML = `
        <strong>שם:</strong> ${contact.name} | 
        <strong>טלפון:</strong> ${contact.phone}
        <select class="category-select" data-id="${contact.id}">
            <option value="">בחר קטגוריה...</option>
            <option value="🏠" ${contact.category === '🏠' ? 'selected' : ''}>משפחה</option>
            <option value="🤝" ${contact.category === '🤝' ? 'selected' : ''}>חברים</option>
            <option value="💼" ${contact.category === '💼' ? 'selected' : ''}>עבודה</option>
        </select>
    `;
    const select = item.querySelector('.category-select');
    select.addEventListener('change', (ev)=>{
        const selectedVal = ev.target.value;
        contact.category = selectedVal;
        console.log("המערך המעודכן:");
        console.table(contactList);
    });
    
    container.appendChild(item);
    });

    return container;
}