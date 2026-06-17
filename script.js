// Jab page pehli baar load ho, toh sirf Home tab dikhao baqi sab hide kar do
document.addEventListener("DOMContentLoaded", function() {
    openTab('home');
});

function openTab(tabId) {
    // 1. Sabhi tab contents (home, menu, contact) ko pakro
    const contents = document.querySelectorAll('.tab-content');
    
    // 2. Sab ko pehle chhupa do (display: none kar do)
    contents.forEach(content => {
        content.style.display = 'none';
        content.classList.remove('active-content');
    });

    // 3. Sabhi navigation buttons se 'active' class hatao
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // 4. Jo tab click hua hai, usko dhoondo aur uski display style ko CSS ke mutabik set karo
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        // Agar 'menu' click hua hai toh grid layout dikhao, warna flex/block dikhao
        if (tabId === 'menu') {
            activeTab.style.display = 'grid';
        } else if (tabId === 'home') {
            activeTab.style.display = 'flex';
        } else {
            activeTab.style.display = 'block';
        }
        activeTab.classList.add('active-content');
    }

    // 5. Jis button par click kiya gaya hai, usko active highlight kar do
    // Hum safe rehne ke liye current target ko manually bhi event se pakar sakte hain
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('active');
    } else {
        // Fallback: Agar event missing ho to button ke text se dhoond lo
        buttons.forEach(btn => {
            if (btn.getAttribute('onclick').includes(tabId)) {
                btn.classList.add('active');
            }
        });
    }
}