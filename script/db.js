const contactList = [
  {id: 1, name: "אברהם לוי", phone: "050-1234567" },
  {id: 2,name: "יצחק כהן", phone: "052-9876543" },
  {id: 3, name: "משה ישראלי", phone: "054-1112223" },
  {id: 4, name: "דוד מזרחי", phone: "053-4445556" },
  {id: 5, name: "שמואל פרץ", phone: "058-7778889" },

];

let nextId = 6;

export function addContact(name,phone)
{
    const newContact = {id: nextId++,name,phone};
    contactList.push(newContact);
}

export function render()
{
    const container = document.createElement('ul')
    container.id = 'contacts';

    contactList.forEach(contact => {
        const item = document.createElement('li');
        item.className = 'contact-item';
        item.innerHTML = `<strong>שם:</strong> ${contact.name} | <strong>טלפון:</strong> ${contact.phone}`;
        container.appendChild(item);
    })

    return container;
}