// Diacritics Mapping Constants (Expanded to 12 types)
const DIACRITICS_MAP = {
    // 1. Macron: -
    'a-': 'ā', 'A-': 'Ā',
    'e-': 'ē', 'E-': 'Ē',
    'i-': 'ī', 'I-': 'Ī',
    'o-': 'ō', 'O-': 'Ō',
    'u-': 'ū', 'U-': 'Ū',
    'y-': 'ȳ', 'Y-': 'Ȳ',
    'g-': 'ḡ', 'G-': 'Ḡ',
    
    // 2. Acute: '
    "a'": "á", "A'": "Á",
    "e'": "é", "E'": "É",
    "i'": "í", "I'": "Í",
    "o'": "ó", "O'": "Ó",
    "u'": "ú", "U'": "Ú",
    "y'": "ý", "Y'": "Ý",
    "c'": "ć", "C'": "Ć",
    "g'": "ǵ", "G'": "Ǵ",
    "l'": "ĺ", "L'": "Ĺ",
    "n'": "ń", "N'": "Ń",
    "r'": "ŕ", "R'": "Ŕ",
    "s'": "ś", "S'": "Ś",
    "z'": "ź", "Z'": "Ź",

    // 3. Grave: `
    "a`": "à", "A`": "À",
    "e`": "è", "E`": "È",
    "i`": "ì", "I`": "Ì",
    "o`": "ò", "O`": "Ò",
    "u`": "ù", "U`": "Ù",
    "y`": "ỳ", "Y`": "Ỳ",

    // 4. Circumflex: ^
    "a^": "â", "A^": "Â",
    "e^": "ê", "E^": "Ê",
    "i^": "î", "I^": "Î",
    "o^": "ô", "O^": "Ô",
    "u^": "û", "U^": "Û",
    "w^": "ŵ", "W^": "Ŵ",
    "y^": "ŷ", "Y^": "Ŷ",
    "c^": "ĉ", "C^": "Ĉ",
    "g^": "ĝ", "G^": "Ĝ",
    "h^": "ĥ", "H^": "Ĥ",
    "j^": "ĵ", "J^": "Ĵ",
    "s^": "ŝ", "S^": "Ŝ",

    // 5. Tilde: ~
    "a~": "ã", "A~": "Ã",
    "e~": "ẽ", "E~": "Ẽ",
    "i~": "ĩ", "I~": "Ĩ",
    "o~": "õ", "O~": "Õ",
    "u~": "ũ", "U~": "Ũ",
    "n~": "ñ", "N~": "Ñ",
    "y~": "ỹ", "Y~": "Ỹ",

    // 6. Umlaut / Dieresis: :
    "a:": "ä", "A:": "Ä",
    "e:": "ë", "E:": "Ë",
    "i:": "ï", "I:": "Ï",
    "o:": "ö", "O:": "Ö",
    "u:": "ü", "U:": "Ü",
    "y:": "ÿ", "Y:": "Ÿ",

    // 7. Cedilla: ,
    "c,": "ç", "C,": "Ç",
    "s,": "ş", "S,": "Ş",
    "t,": "ţ", "T,": "Ţ",

    // 8. Ring: *
    "a*": "å", "A*": "Å",
    "u*": "ů", "U*": "Ů",

    // 9. Caron: <
    "c<": "č", "C<": "Č",
    "s<": "š", "S<": "Š",
    "z<": "ž", "Z<": "Ž",
    "d<": "ď", "D<": "Ď",
    "t<": "ť", "T<": "Ť",
    "n<": "ň", "N<": "Ň",
    "r<": "ř", "R<": "Ř",
    "e<": "ě", "E<": "Ě",
    "l<": "ľ", "L<": "Ľ",

    // 10. Stroke: /
    "o/": "ø", "O/": "Ø",
    "d/": "đ", "D/": "Đ",
    "l/": "ł", "L/": "Ł",
    "a/": "æ", "A/": "Æ",
    "o+": "œ", "O+": "Œ",

    // 11. Breve: (
    "a(": "ă", "A(": "Ă",
    "g(": "ğ", "G(": "Ğ",
    "u(": "ŭ", "U(": "Ŭ",

    // 12. Ogonek: ;
    "a;": "ą", "A;": "Ą",
    "e;": "ę", "E;": "Ę",
    "i;": "į", "I;": "Į",
    "u;": "ų", "U;": "Ų"
};

// Auto-generate reverse map for double-tap escape
const REVERSE_MAP = {};
for (const [key, value] of Object.entries(DIACRITICS_MAP)) {
    const original = key[0];
    const modifier = key[1];
    REVERSE_MAP[value] = { original, modifier };
}

// Global UI State
let lastReplacement = null;

// DOM Elements
const editor = document.getElementById('editor');
const charCount = document.getElementById('char-count');
const wordCount = document.getElementById('word-count');
const btnClear = document.getElementById('btn-clear');
const btnCopy = document.getElementById('btn-copy');
const toastContainer = document.getElementById('toast-container');

// Sidebar Elements
const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
const btnCloseSidebar = document.getElementById('btn-close-sidebar');
const historySidebar = document.getElementById('history-sidebar');
const historyList = document.getElementById('history-list');
const historyEmpty = document.getElementById('history-empty');
const btnClearHistory = document.getElementById('btn-clear-history');

// Collapsible Help Card Elements
const collapsibleHelpCard = document.getElementById('collapsible-help-card');
const btnToggleHelp = document.getElementById('btn-toggle-help');

// Tabs & Quick Click Panels
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

/* ---------------------------------------------------- */
/* Core Logic: Diacritics Conversion & Undo            */
/* ---------------------------------------------------- */

// Main check function called after text changes
function checkAndReplaceDiacritics(typedChar) {
    const pos = editor.selectionStart;
    const text = editor.value;

    // We need at least 2 characters to check for conversion
    if (pos < 1) return;

    const modifiers = ['-', "'", '`', '^', '~', ':', ',', '*', '<', '/', '+', '(', ';'];
    
    // Check if the typed character is a modifier
    if (modifiers.includes(typedChar)) {
        const charBefore = text.substring(pos - 2, pos - 1);
        const combo = charBefore + typedChar;

        // Rule 1: Standard replacement (e.g. a + - -> ā)
        if (DIACRITICS_MAP[combo]) {
            const replacement = DIACRITICS_MAP[combo];
            
            // Apply replacement
            editor.value = text.substring(0, pos - 2) + replacement + text.substring(pos);
            editor.selectionStart = editor.selectionEnd = pos - 1;

            // Save for Undo
            lastReplacement = {
                index: pos - 2,
                original: combo,
                replacement: replacement
            };
            return;
        }

        // Rule 2: Double-tap escape (e.g. ā + - -> a-)
        if (REVERSE_MAP[charBefore]) {
            const mapped = REVERSE_MAP[charBefore];
            // If the typed modifier matches the one that created the preceding diacritics
            if (mapped.modifier === typedChar) {
                // Change back to original letter + modifier
                editor.value = text.substring(0, pos - 2) + mapped.original + typedChar + text.substring(pos);
                editor.selectionStart = editor.selectionEnd = pos;
                lastReplacement = null; // Clear undo state
                return;
            }
        }
    }
    
    // Typing any other key clears the undo state
    if (typedChar !== 'Backspace') {
        lastReplacement = null;
    }
}

// Handle keydown for Backspace undo
editor.addEventListener('keydown', (e) => {
    // Handle Backspace Undo
    if (e.key === 'Backspace' && lastReplacement) {
        const pos = editor.selectionStart;
        const text = editor.value;

        // Check if the cursor is directly after the replaced diacritic character
        if (pos === lastReplacement.index + lastReplacement.replacement.length) {
            const charAtCursor = text.substring(lastReplacement.index, pos);
            
            if (charAtCursor === lastReplacement.replacement) {
                e.preventDefault(); // Stop normal backspace

                // Restore original 2 characters
                editor.value = text.substring(0, lastReplacement.index) + 
                               lastReplacement.original + 
                               text.substring(pos);
                
                // Position cursor at the end of the restored pair
                editor.selectionStart = editor.selectionEnd = lastReplacement.index + lastReplacement.original.length;
                
                // Clear undo state
                lastReplacement = null;
                updateStats();
                showToast('이전 조합 상태로 되돌렸습니다.', 'info');
            }
        }
    }
});

// Standard input listener
editor.addEventListener('input', (e) => {
    if (e.inputType === 'insertText' && e.data) {
        checkAndReplaceDiacritics(e.data);
    }
    updateStats();
    
    // Highlight matching cheat sheet rules if they type a matching letter
    updateCheatSheetHighlight();
});

/* ---------------------------------------------------- */
/* UI Interactions: Editor Stats, Toast, Tabs           */
/* ---------------------------------------------------- */

// Update character and word count
function updateStats() {
    const text = editor.value;
    charCount.textContent = `${text.length}자`;
    
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    wordCount.textContent = `${words}단어`;
}

// Toast Notification System
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '';
    if (type === 'success') {
        icon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else {
        icon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    toastContainer.appendChild(toast);
    
    // Automatically remove toast after animation ends
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Clear Editor text
btnClear.addEventListener('click', () => {
    editor.value = '';
    editor.focus();
    lastReplacement = null;
    updateStats();
    showToast('입력창이 비워졌습니다.', 'info');
});

// Copy Editor text to Clipboard
btnCopy.addEventListener('click', async () => {
    const text = editor.value;
    if (!text.trim()) {
        showToast('복사할 텍스트가 없습니다.', 'info');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        
        // Success Button Animation
        const copyIcon = btnCopy.querySelector('.copy-icon');
        const checkIcon = btnCopy.querySelector('.check-icon');
        const btnText = btnCopy.querySelector('span');
        
        copyIcon.classList.add('hidden');
        checkIcon.classList.remove('hidden');
        btnText.textContent = '복사 완료!';
        btnCopy.style.background = 'linear-gradient(135deg, var(--color-success) 0%, #065f46 100%)';
        
        showToast('텍스트가 클립보드에 복사되었습니다.');
        saveToHistory(text);

        setTimeout(() => {
            copyIcon.classList.remove('hidden');
            checkIcon.classList.add('hidden');
            btnText.textContent = '텍스트 복사';
            btnCopy.style.background = '';
        }, 2000);
        
    } catch (err) {
        showToast('복사에 실패했습니다. 권한을 확인하세요.', 'danger');
    }
});

// Tabs Switching in Quick-Click Panel
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding pane
        const tabId = button.getAttribute('data-tab');
        document.getElementById(`tab-${tabId}`).classList.add('active');
        
        // Scroll tab button into view horizontally if needed
        button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
});

// ---- Shift Toggle for Quick-Click Panel ----
let isShiftActive = false;
const btnShiftToggle = document.getElementById('btn-shift-toggle');
const allCharBtns = document.querySelectorAll('.char-btn');

function applyShiftState() {
    allCharBtns.forEach(btn => {
        const lower = btn.dataset.lower;
        const upper = btn.dataset.upper;
        if (lower && upper) {
            btn.textContent = isShiftActive ? upper : lower;
        }
    });
    if (btnShiftToggle) {
        btnShiftToggle.classList.toggle('shift-active', isShiftActive);
    }
}

if (btnShiftToggle) {
    btnShiftToggle.addEventListener('click', () => {
        isShiftActive = !isShiftActive;
        applyShiftState();
    });
}

// Also support physical Shift key while hovering/using the panel
document.addEventListener('keydown', (e) => {
    if (e.key === 'Shift' && !isShiftActive) {
        isShiftActive = true;
        applyShiftState();
    }
});
document.addEventListener('keyup', (e) => {
    // Only auto-reset if shift was activated by physical key (not button toggle)
    if (e.key === 'Shift' && isShiftActive && btnShiftToggle && !btnShiftToggle.classList.contains('shift-active')) {
        isShiftActive = false;
        applyShiftState();
    }
});

// Insert Character via Quick-Click Buttons
allCharBtns.forEach(button => {
    button.addEventListener('click', () => {
        const char = button.textContent;
        insertCharacter(char);
        showToast(`'${char}' 문자가 입력되었습니다.`, 'success');
    });
});

// Helper: Insert text at cursor
function insertCharacter(char) {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const text = editor.value;
    
    editor.value = text.slice(0, start) + char + text.slice(end);
    editor.selectionStart = editor.selectionEnd = start + char.length;
    editor.focus();
    
    lastReplacement = null; // Clear replacement undo stack since it's a direct insert
    updateStats();
}

// Highlight matching cheat sheet rules when cursor is near text
function updateCheatSheetHighlight() {
    const pos = editor.selectionStart;
    const text = editor.value;
    if (pos === 0) {
        document.querySelectorAll('.help-kbd-row').forEach(r => r.classList.remove('active'));
        return;
    }
    
    // Look at last typed char
    const lastChar = text.substring(pos - 1, pos);
    const rules = document.querySelectorAll('.help-kbd-row');
    
    rules.forEach(rule => {
        const mod = rule.getAttribute('data-mod');
        if (lastChar === mod) {
            rule.classList.add('active');
        } else {
            rule.classList.remove('active');
        }
    });
}

/* ---------------------------------------------------- */
/* History Storage Sidebar                              */
/* ---------------------------------------------------- */

// Load history from localStorage
function getHistory() {
    const history = localStorage.getItem('diacritics_history');
    return history ? JSON.parse(history) : [];
}

// Save text snippet to history list
function saveToHistory(text) {
    if (!text.trim()) return;
    
    let history = getHistory();
    
    // Remove if already exists to push it to the top
    history = history.filter(item => item.text !== text);
    
    // Add new item to front of array
    history.unshift({
        text: text,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        chars: text.length
    });
    
    // Cap history size to 15 items
    if (history.length > 15) {
        history.pop();
    }
    
    localStorage.setItem('diacritics_history', JSON.stringify(history));
    renderHistory();
}

// Render history items into the DOM list
function renderHistory() {
    const history = getHistory();
    historyList.innerHTML = '';
    
    if (history.length === 0) {
        historyEmpty.classList.remove('hidden');
        historyList.classList.add('hidden');
        return;
    }
    
    historyEmpty.classList.add('hidden');
    historyList.classList.remove('hidden');
    
    history.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'history-item';
        
        li.innerHTML = `
            <span class="history-item-text">${escapeHtml(item.text)}</span>
            <div class="history-item-meta">
                <span>${item.time}</span>
                <span>${item.chars}자</span>
            </div>
            <button class="btn-delete-item" data-index="${index}" title="삭제">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </button>
        `;
        
        // Load text into editor when clicking item
        li.addEventListener('click', (e) => {
            if (e.target.closest('.btn-delete-item')) return; // Ignore if delete btn was clicked
            editor.value = item.text;
            updateStats();
            editor.focus();
            showToast('히스토리에서 텍스트를 불러왔습니다.', 'success');
        });
        
        // Hook up individual delete button
        const btnDelete = li.querySelector('.btn-delete-item');
        btnDelete.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteHistoryItem(index);
        });
        
        historyList.appendChild(li);
    });
}

// Delete single history item
function deleteHistoryItem(index) {
    let history = getHistory();
    history.splice(index, 1);
    localStorage.setItem('diacritics_history', JSON.stringify(history));
    renderHistory();
    showToast('기록이 삭제되었습니다.', 'info');
}

// Clear all history list
btnClearHistory.addEventListener('click', () => {
    localStorage.removeItem('diacritics_history');
    renderHistory();
    showToast('전체 히스토리가 비워졌습니다.', 'info');
});

// Toggle Sidebar Open/Close
btnToggleSidebar.addEventListener('click', () => {
    historySidebar.classList.toggle('open');
    renderHistory();
});

btnCloseSidebar.addEventListener('click', () => {
    historySidebar.classList.remove('open');
});

// Close sidebar when clicking outside it
document.addEventListener('click', (e) => {
    if (!historySidebar.contains(e.target) && 
        !btnToggleSidebar.contains(e.target) && 
        historySidebar.classList.contains('open')) {
        historySidebar.classList.remove('open');
    }
});

/* ---------------------------------------------------- */
/* Collapsible Help Dialogue                            */
/* ---------------------------------------------------- */

// Toggle Collapsible Help Card
btnToggleHelp.addEventListener('click', () => {
    collapsibleHelpCard.classList.toggle('collapsed');
});

// Escape key closes sidebar
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        historySidebar.classList.remove('open');
    }
});

// Helper function to escape HTML special characters
function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}

// Initial Setup
updateStats();
renderHistory();
