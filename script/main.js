//main.js
import { addContact, render, clearAllData } from "./db.js"; // להוסיף את הייבוא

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

document.addEventListener('DOMContentLoaded', () => {
    const initialList = render(); // יצירת הרשימה
    const container = document.getElementById('contacts');
    if (container) {
        container.replaceWith(initialList); // הזרקה ל-DOM
    }
});

function clearAllContacts() {
    if (confirm("האם אתה בטוח שברצונך למחוק את כל אנשי הקשר?")) {
        clearAllData(); // קריאה לפונקציה המיוצאת מה-DB
        location.reload(); 
    }
}

// חיבור הכפתורים לפעולות
document.getElementById('btn-print').addEventListener('click', () => {
    window.print(); // פעולת הדפסה
});

document.getElementById('btn-clear-all').addEventListener('click', clearAllContacts);

document.getElementById('btn-close').addEventListener('click', () => {
    if (confirm("האם לסגור את הלשונית?")) {
        window.close(); // סגירת האתר (עובד לרוב רק אם הדף נפתח על ידי סקריפט)
    }
});

