/**
 * Personal Productivity Dashboard - Logic
 */

// 1. Personalization Logic
function checkUser() {
    const storedName = localStorage.getItem('dashboard-username');
    if (!storedName) {
        document.getElementById('name-modal').classList.remove('hidden');
    } else {
        updateGreeting(storedName);
    }
}

function saveName() {
    const nameInput = document.getElementById('name-input-modal');
    const name = nameInput.value.trim();
    if (name) {
        localStorage.setItem('dashboard-username', name);
        updateGreeting(name);
        document.getElementById('name-modal').classList.add('hidden');
    }
}

function updateGreeting(name) {
    document.getElementById('user-greeting').innerHTML = `Hey <span class="text-blue-600 font-black">${name}</span>`;
}

// 2. Random Quotes
const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Don't count the days, make the days count.", author: "Muhammad Ali" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
    {text:"I don't know how but I will.",author:"unknown"},
    {text:"This comeback is personal,its an apology to myself for getting involve with the sh*t,I didn't deserve.",author:"unknown"},
    {text:"Your self-respect gotta be stronger than your feelings.",author:"poppy"},
    {text:"Only dead fishes go with the flow,Break the Flow",author:"unknown"},
    {text:"You failed again congratulations,atleast you tried again.",author:"unknown"},
    {text:"Push yourself, because no one else is going to do it for you.",author:"unknown"},
    {text:"Obsession beats talent.",author:"unknown"},
    {text:"Study because you need to show them what are u capable of.",author:"dodo"}
];

let currentQuoteIndex = -1;
function displayRandomQuote() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === currentQuoteIndex);
    
    currentQuoteIndex = randomIndex;
    const quote = quotes[randomIndex];
    
    const qText = document.getElementById('quote-text');
    const qAuth = document.getElementById('quote-author');
    
    qText.style.opacity = 0;
    qAuth.style.opacity = 0;
    
    setTimeout(() => {
        qText.innerText = `"${quote.text}"`;
        qAuth.innerText = `- ${quote.author}`;
        qText.style.opacity = 1;
        qAuth.style.opacity = 1;
    }, 200);
}

// 3. Live Clock & Dynamic Backgrounds
const landscapes = [
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2070',
    'https://images.unsplash.com/photo-1490750916424-85bc05a39b46?auto=format&fit=crop&q=80&w=2070'
];

let lastBgIndex = -1;

function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const timeStr = `${h}:${m}:${s}`;
    
    const clockEl = document.getElementById('clock');
    const fsClockEl = document.getElementById('fs-clock');
    if(clockEl) clockEl.innerText = timeStr;
    if(fsClockEl) fsClockEl.innerText = timeStr;
    
    const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);
    
    const dateEl = document.getElementById('date');
    const fsDateEl = document.getElementById('fs-date');
    if(dateEl) dateEl.innerText = dateStr;
    if(fsDateEl) fsDateEl.innerText = dateStr;
}
setInterval(updateClock, 1000);

function toggleFullscreenClock() {
    const fsOverlay = document.getElementById('fullscreen-clock-overlay');
    const isOpening = fsOverlay.classList.contains('hidden');

    if (isOpening) {
        // Change background every time we enter Focus Mode (Zoom in)
        let nextIndex;
        do {
            nextIndex = Math.floor(Math.random() * landscapes.length);
        } while (nextIndex === lastBgIndex);
        
        lastBgIndex = nextIndex;
        fsOverlay.style.backgroundImage = `url('${landscapes[nextIndex]}')`;
    }

    fsOverlay.classList.toggle('hidden');
}

// 4. Slider Navigation
function moveSlide(index) {
    const slider = document.getElementById('slider');
    slider.style.transform = `translateX(-${index * 100}%)`;
    
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.remove('bg-slate-300');
            dot.classList.add('bg-blue-600', 'w-6');
        } else {
            dot.classList.remove('bg-blue-600', 'w-6');
            dot.classList.add('bg-slate-300');
        }
    });
}

// 5. Calendar Generation
function generateCalendar() {
    const container = document.getElementById('calendar-days');
    if(!container) return;
    container.innerHTML = ''; 
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const firstDay = new Date(year, month, 1).getDay();
    const offset = (firstDay === 0 ? 6 : firstDay - 1); 

    for(let i=0; i < offset; i++) {
        const empty = document.createElement('div');
        container.appendChild(empty);
    }
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for(let i=1; i<=daysInMonth; i++) {
        const day = document.createElement('div');
        const isToday = i === now.getDate();
        day.className = `h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all cursor-default ${isToday ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'hover:bg-slate-100 text-slate-500'}`;
        day.innerText = i;
        container.appendChild(day);
    }
}

// 6. To-Do List Persistence
function saveTodos() {
    const items = [];
    document.querySelectorAll('.todo-item').forEach(li => {
        items.push({
            text: li.querySelector('span').innerText,
            completed: li.querySelector('input').checked
        });
    });
    localStorage.setItem('dashboard-todos', JSON.stringify(items));
}

function addTodo(text = '', completed = false) {
    const input = document.getElementById('todo-input');
    const val = text || input.value.trim();
    if (!val) return;

    const li = document.createElement('li');
    li.className = "todo-item flex items-center gap-4 p-4 bg-slate-50 rounded-2xl group transition-all hover:bg-white hover:shadow-md border border-slate-100";
    li.innerHTML = `
        <input type="checkbox" ${completed ? 'checked' : ''} onchange="saveTodos()" class="w-5 h-5 rounded-lg border-2 border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer">
        <span class="text-sm font-semibold text-slate-700 flex-1 cursor-default transition-all">${val}</span>
        <button onclick="this.parentElement.remove(); saveTodos();" class="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all font-bold">×</button>
    `;
    document.getElementById('todo-list').appendChild(li);
    if (!text) input.value = '';
    saveTodos();
}

// 7. Initialize and Listeners
window.onload = () => {
    checkUser();
    displayRandomQuote();
    updateClock();
    generateCalendar();
    
    // To-Do Enter key
    const todoInput = document.getElementById('todo-input');
    if (todoInput) {
        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addTodo();
        });
    }

    // Load Notes
    const notesTextarea = document.getElementById('notes-textarea');
    if (notesTextarea) {
        const savedNotes = localStorage.getItem('dashboard-notes');
        if (savedNotes) notesTextarea.value = savedNotes;
        
        notesTextarea.addEventListener('input', () => {
            localStorage.setItem('dashboard-notes', notesTextarea.value);
        });
    }

    // Load Todos
    const savedTodos = JSON.parse(localStorage.getItem('dashboard-todos') || '[]');
    savedTodos.forEach(t => addTodo(t.text, t.completed));
};