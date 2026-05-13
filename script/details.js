//details.js

/**
 * מאזין לאירוע טעינת ה-DOM כדי להבטיח שהאלמנטים קיימים לפני הגישה אליהם.
 * הפונקציה שולפת את ה-ID מכתובת ה-URL, מאחזרת את אנשי הקשר מהאחסון המקומי ומציגה את הפרטים.
 */
document.addEventListener('DOMContentLoaded', () => {

    /** 
     * אובייקט לניהול פרמטרים משורת הכתובת (Query String)
     * @type {URLSearchParams} 
     */
    const params = new URLSearchParams(window.location.search);

    /** 
     * המזהה הייחודי של איש הקשר כפי שהתקבל מה-URL
     * @type {number} 
     */
    const id = Number(params.get('id'));

    /** 
     * שליפת רשימת אנשי הקשר הגלובלית מה-localStorage
     * @type {Array<Object>} 
     */
    const contacts = JSON.parse(localStorage.getItem('global_contacts')) || [];

    /** 
     * חיפוש איש הקשר הספציפי במערך לפי ה-ID
     * @type {Object|undefined} 
     */
    const contact = contacts.find(c => c.id === id);

    // אם נמצא איש קשר, נזריק את הנתונים שלו לאלמנטים ב-HTML
    if (contact) {
        /** @type {HTMLElement} */
        const nameEl = document.getElementById('display-name');
        /** @type {HTMLElement} */
        const phoneEl = document.getElementById('display-phone');
        /** @type {HTMLElement} */
        const categoryEl = document.getElementById('display-category');

        if (nameEl) nameEl.textContent = contact.name;
        if (phoneEl) phoneEl.textContent = contact.phone;
        if (categoryEl) categoryEl.textContent = contact.category || "ללא קטגוריה";
    } else {
        console.error("איש קשר לא נמצא במערכת.");
    }
});