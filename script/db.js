//db.js

/**
 * @typedef {Object} Contact
 * @property {number} id - המזהה הייחודי של איש הקשר
 * @property {string} name - שם איש הקשר
 * @property {string} phone - מספר הטלפון
 * @property {string} category - האייקון או הקטגוריה שנבחרה
 */

const STORAGE_KEY = 'global_contacts';

/**
 * רשימת אנשי הקשר - נשלפת מהאחסון המקומי או מאותחלת בערכי ברירת מחדל
 * @type {Contact[]}
 */
let contactList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {id: 1, name: "אברהם לוי", phone: "050-1234567", category: "" },
  {id: 2,name: "יצחק כהן", phone: "052-9876543" , category: "" },
  {id: 3, name: "משה ישראלי", phone: "054-1112223" , category: "" },
  {id: 4, name: "דוד מזרחי", phone: "053-4445556" , category: "" },
  {id: 5, name: "שמואל פרץ", phone: "058-7778889" , category: "" },

];

/**
 * מחשב את ה-ID הבא על בסיס הרשימה הקיימת כדי למנוע כפילויות
 */
let nextId = contactList.length > 0 ? Math.max(...contactList.map(c => c.id)) + 1 : 1;

/**
 * שומר את המצב הנוכחי של רשימת אנשי הקשר ל-localStorage
 * @returns {void}
 */
function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contactList));
}

/**
 * מוסיף איש קשר חדש לרשימה ושומר את השינוי
 * @param {string} name - שם איש הקשר החדש
 * @param {string} phone - טלפון איש הקשר החדש
 * @returns {void}
 */

export function addContact(name,phone)
{
    const newContact = {id: nextId++,name,phone,category: ""};
    contactList.push(newContact);
    saveToStorage();
}


/**
 * מייצר אלמנט DOM המציג את רשימת אנשי הקשר.
 * כל פריט ברשימה מהווה קישור לדף הפרטים האישיים.
 * @returns {HTMLUListElement} אלמנט הרשימה המעודכן
 */
export function render() {  
    // אם המערך לא קיים או שהוא ריק, נחזיר הודעה פשוטה
    if (!contactList || contactList.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.textContent = "רשימת אנשי הקשר ריקה.";
        emptyMsg.className = "empty-message";
        return emptyMsg;
    }
    
    const container = document.createElement('ul');
    container.id = 'contacts';
   
    contactList.forEach(contact => {
        const item = document.createElement('li');
        item.className = 'contact-item';
        item.style.cursor = 'pointer';

        // בניית התוכן של הפריט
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

        /**
         * הוספת אירוע לחיצה על השורה למעבר לדף הפרטים.
         * מכיוון שהוספנו stopPropagation ל-select, לחיצה עליו לא תפעיל את המעבר הזה.
         */
        item.addEventListener('click', () => {
            window.location.href = `contactDetails.html?id=${contact.id}`;
        });

        const select = item.querySelector('.category-select');

        // מניעת מעבר דף בעת לחיצה על תיבת הבחירה (עצירת הבעבוע)
        select.addEventListener('click', (ev) => {
            ev.stopPropagation(); 
        });

        // עדכון הקטגוריה בעת שינוי
        select.addEventListener('change', (ev) => {
            const selectedVal = ev.target.value;
            const contactId = Number(ev.target.dataset.id);
            updateContactCategory(contactId, selectedVal);
        });
        
        container.appendChild(item);
    });

    return container;
}

/**
 * מעדכנת קטגוריה של איש קשר ספציפי לפי ה-ID שלו.
 * הפונקציה מעדכנת את המערך בזיכרון ודוחפת את השינוי לאחסון המקומי.
 * 
 * @param {number} id - המזהה הייחודי של איש הקשר לעדכון
 * @param {string} newCategory - האייקון או שם הקטגוריה החדשה (π.χ. '🏠', '💼')
 * @returns {boolean} - מחזירה true אם העדכון הצליח, או false אם איש הקשר לא נמצא
 */
export function updateContactCategory(id, newCategory) {

    const contact = contactList.find(c => c.id === id);

    if (contact) {
        contact.category = newCategory;

        saveToStorage();

        console.log(`איש קשר ${id} עודכן לקטגוריה: ${newCategory}`);
        return true;
    }

    console.warn(`לא נמצא איש קשר עם מזהה: ${id}`);
    return false;
}

/**
 * מוחקת את כל אנשי הקשר מהמערך ומעדכנת את האחסון
 */
export function clearAllData() {
    contactList = [];
    saveToStorage();
}