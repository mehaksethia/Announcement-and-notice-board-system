const noticeInput = document.getElementById('noticeInput');
const categoryInput = document.getElementById('categoryInput');
const addBtn = document.getElementById('addBtn');
const noticeGrid = document.getElementById('noticeGrid');
const searchBar = document.getElementById('searchBar');

// Load notices from LocalStorage
let notices = JSON.parse(localStorage.getItem('notices')) || [];

function render(data = notices) {
    noticeGrid.innerHTML = data.map((n, index) => `
        <div class="card ${n.category}">
            <span class="del-btn" onclick="deleteNotice(${n.id})">✕</span>
            <h4>${n.category.toUpperCase()}</h4>
            <p>${n.text}</p>
            <small style="display:block; margin-top:15px; opacity:0.5">${n.date}</small>
        </div>
    `).join('');
}

function addNotice() {
    if (!noticeInput.value) return alert("Enter some text!");

    const newNotice = {
        id: Date.now(),
        text: noticeInput.value,
        category: categoryInput.value,
        date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    notices.unshift(newNotice);
    localStorage.setItem('notices', JSON.stringify(notices));
    noticeInput.value = '';
    render();
}

function deleteNotice(id) {
    notices = notices.filter(n => n.id !== id);
    localStorage.setItem('notices', JSON.stringify(notices));
    render();
}

searchBar.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = notices.filter(n => n.text.toLowerCase().includes(query));
    render(filtered);
});

addBtn.addEventListener('click', addNotice);
window.onload = render;