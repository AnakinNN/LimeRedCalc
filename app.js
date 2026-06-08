document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const inputIndican = document.getElementById('input-indican');
    const sliderIndican = document.getElementById('slider-indican');
    const inputMultiplier = document.getElementById('input-multiplier');
    const sliderMultiplier = document.getElementById('slider-multiplier');
    
    const outputValue = document.getElementById('output-value');
    const gaugeFill = document.getElementById('gauge-fill');
    
    const btnSaveLog = document.getElementById('btn-save-log');
    const btnClearHistory = document.getElementById('btn-clear-history');
    const btnExportCsv = document.getElementById('btn-export-csv');
    const historyActions = document.getElementById('history-actions');
    const tbodyHistory = document.getElementById('tbody-history');
    const historyEmptyState = document.getElementById('history-empty-state');
    
    const presetButtons = document.querySelectorAll('.preset-btn');
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const iconSun = document.getElementById('icon-sun');
    const iconMoon = document.getElementById('icon-moon');
    
    const btnLangToggle = document.getElementById('btn-lang-toggle');
    
    // Accordion Elements
    const accordions = document.querySelectorAll('.accordion-item');

    // Translation Dictionaries
    const TRANSLATIONS = {
        en: {
            title: "Lime Red Calculator for Indigo Water Precipitation by ProductSNRU",
            subtitle: "Determine lime usage per indigo water volume instantly",
            "parameters-title": "Calculator Parameters",
            "indican-label": "Indigo Water Volume (Liters)",
            "multiplier-label": "Red Lime Water Amount (Grams)",
            "presets-label": "Quick Presets",
            "preset-default": "Default (18.0 &times; 15)",
            "preset-low": "Low (10.0 &times; 15)",
            "preset-medium": "Medium (25.0 &times; 15)",
            "preset-high": "High (40.0 &times; 20)",
            "help-title": "How It Works & Explanation",
            "help-calc-header": "Formula & Math",
            "help-calc-p1": "This calculator performs a direct ratio calculation based on parameters:",
            "help-calc-formula": "Lime Red Use = Indigo Water (L) &times; Red Lime Water (g)",
            "help-calc-p2": "By default, with an Indigo Water level of <strong>18.0</strong> and a Red Lime Water amount of <strong>15.0</strong>, the required Lime Red Use is <strong>270.0</strong>.",
            "help-def-header": "Key Terms Defined",
            "help-def-indican-strong": "Indigo Water Volume:",
            "help-def-indican-text": "The volume of extracted indigo water to be precipitated with red lime.",
            "help-def-multiplier-strong": "Red Lime Water Amount:",
            "help-def-multiplier-text": "The amount of red lime water (in grams) used per liter of indigo water.",
            "help-def-limered-strong": "Lime Red Use:",
            "help-def-limered-text": "The calculated quantity of lime substance required to neutralize, precipitate, or process the target solution based on the indigo water volume.",
            "result-title": "Calculation Result",
            "result-label": "Lime Red Use",
            "result-unit": "Units Required (Grams)",
            "save-log": "Save to Log",
            "history-title": "Calculation Log",
            "export-csv": "Export CSV",
            "clear-history": "Clear All",
            "th-time": "Time",
            "th-indican": "Indigo Water (L)",
            "th-multiplier": "Red Lime Water (g)",
            "th-limered": "Lime Red (g)",
            "empty-title": "No saved calculations yet.",
            "empty-desc": "Adjust parameters and click \"Save to Log\" to store records.",
            "footer-text": "&copy; 2026 Lime Red Calculator for Indigo Water Precipitation by ProductSNRU. Created for easy online and mobile use. Powered by <a href=\"mailto:iampk@duck.com\">iampk@duck.com</a> (Contact Us)",
            // Dynamic & Dialog Values
            confirmClear: "Are you sure you want to clear your calculation log?",
            saved: "Saved!",
            deleteTitle: "Delete calculation",
            saveText: "Save to Log"
        },
        th: {
            title: "เครื่องคำนวณปริมาณปูนแดงเพื่อตกตะกอนน้ำคราม by ProductSNRU",
            subtitle: "คำนวณปริมาณการใช้ปูนแดงต่อปริมาณน้ำครามได้ทันที",
            "parameters-title": "ค่าตัวแปรการคำนวณ",
            "indican-label": "ปริมาณน้ำคราม (ลิตร)",
            "multiplier-label": "ปริมาณน้ำปูนแดงที่ใช้ (กรัม)",
            "presets-label": "ค่าด่วนที่ตั้งไว้",
            "preset-default": "ค่าเริ่มต้น (18.0 &times; 15)",
            "preset-low": "ต่ำ (10.0 &times; 15)",
            "preset-medium": "ปานกลาง (25.0 &times; 15)",
            "preset-high": "สูง (40.0 &times; 20)",
            "help-title": "หลักการทำงานและคำอธิบาย",
            "help-calc-header": "สูตรและคณิตศาสตร์",
            "help-calc-p1": "เครื่องคำนวณนี้ใช้วิธีคำนวณอัตราส่วนโดยตรง:",
            "help-calc-formula": "ปริมาณปูนแดงที่ใช้ = ปริมาณน้ำคราม (ลิตร) &times; ปริมาณน้ำปูนแดงที่ใช้ (กรัม)",
            "help-calc-p2": "โดยปกติ หากกำหนดปริมาณน้ำคราม (ลิตร) เป็น <strong>18.0</strong> และปริมาณน้ำปูนแดงที่ใช้ (กรัม) เป็น <strong>15.0</strong> ปริมาณปูนแดงที่ใช้จะเท่ากับ <strong>270.0</strong>",
            "help-def-header": "คำอธิบายคำศัพท์สำคัญ",
            "help-def-indican-strong": "ปริมาณน้ำคราม (ลิตร) (Indigo Water Volume):",
            "help-def-indican-text": "ปริมาณน้ำครามที่ต้องการนำมาตกตะกอนด้วยปูนแดง",
            "help-def-multiplier-strong": "ปริมาณน้ำปูนแดงที่ใช้ (กรัม) (Red Lime Water Amount):",
            "help-def-multiplier-text": "ปริมาณปูนแดง (กรัม) ที่ใช้ต่อน้ำคราม 1 ลิตร",
            "help-def-limered-strong": "ปริมาณปูนแดงที่ใช้ (Lime Red Use):",
            "help-def-limered-text": "ปริมาณปูนแดงรวมที่ต้องใช้ในการตกตะกอนน้ำครามตามสัดส่วนที่กำหนด",
            "result-title": "ผลลัพธ์การคำนวณ",
            "result-label": "ปริมาณปูนแดงที่ใช้",
            "result-unit": "หน่วยที่ต้องการใช้ (กรัม)",
            "save-log": "บันทึกลงประวัติ",
            "history-title": "บันทึกประวัติการคำนวณ",
            "export-csv": "ส่งออก CSV",
            "clear-history": "ล้างทั้งหมด",
            "th-time": "เวลา",
            "th-indican": "ปริมาณน้ำคราม (ลิตร)",
            "th-multiplier": "ปริมาณน้ำปูนแดงที่ใช้ (กรัม)",
            "th-limered": "ปูนแดง (กรัม)",
            "empty-title": "ยังไม่มีการบันทึกประวัติการคำนวณ",
            "empty-desc": "ปรับตั้งค่าตัวแปรและคลิก \"บันทึกลงประวัติ\" เพื่อเก็บข้อมูล",
            "footer-text": "&copy; 2026 เครื่องคำนวณปริมาณปูนแดงเพื่อตกตะกอนน้ำคราม by ProductSNRU. สร้างขึ้นเพื่อการใช้งานผ่านหน้าเว็บและมือถืออย่างง่ายดาย พัฒนาโดย <a href=\"mailto:iampk@duck.com\">iampk@duck.com</a> (ติดต่อเรา)",
            // Dynamic & Dialog Values
            confirmClear: "คุณแน่ใจหรือไม่ที่จะล้างประวัติการคำนวณทั้งหมด?",
            saved: "บันทึกแล้ว!",
            deleteTitle: "ลบรายการคำนวณ",
            saveText: "บันทึกลงประวัติ"
        }
    };

    // App State
    let history = [];
    let currentLang = 'en';
    const DEFAULT_INDICAN_MAX = 1000;
    const DEFAULT_MULTIPLIER_MAX = 30;

    // Initialize Page
    initTheme();
    initLanguage();
    initEventListeners();
    loadHistory();
    calculate();

    // --- Theme Controller ---
    function initTheme() {
        const savedTheme = localStorage.getItem('lime_calc_theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'light') {
            setTheme('light');
        } else if (savedTheme === 'dark') {
            setTheme('dark');
        } else {
            setTheme(systemPrefersDark ? 'dark' : 'light');
        }
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('lime_calc_theme', theme);
        
        if (theme === 'dark') {
            iconSun.style.display = 'block';
            iconMoon.style.display = 'none';
        } else {
            iconSun.style.display = 'none';
            iconMoon.style.display = 'block';
        }
    }

    // --- Language Controller ---
    function initLanguage() {
        const savedLang = localStorage.getItem('lime_calc_lang');
        const userLang = (navigator.language || navigator.userLanguage).toLowerCase();
        
        if (savedLang === 'en' || savedLang === 'th') {
            setLanguage(savedLang);
        } else {
            // Default to Thai if browser language is Thai, otherwise English
            setLanguage(userLang.startsWith('th') ? 'th' : 'en');
        }
    }

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lime_calc_lang', lang);
        
        // Show the OTHER language in the switcher button
        btnLangToggle.textContent = lang === 'en' ? 'TH' : 'EN';
        
        // Apply translations
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (TRANSLATIONS[lang][key]) {
                if (key.includes('formula') || key.includes('-p') || key.includes('preset') || key.includes('footer') || key.includes('empty-desc')) {
                    el.innerHTML = TRANSLATIONS[lang][key];
                } else {
                    el.textContent = TRANSLATIONS[lang][key];
                }
            }
        });
        
        // Re-render history table to update header & button tooltips
        renderHistory();
    }

    // --- Event Listeners ---
    function initEventListeners() {
        // Theme Toggle Click
        btnThemeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });

        // Language Toggle Click
        btnLangToggle.addEventListener('click', () => {
            setLanguage(currentLang === 'en' ? 'th' : 'en');
        });

        // Indican Inputs Sync
        inputIndican.addEventListener('input', () => {
            let val = parseFloat(inputIndican.value);
            if (isNaN(val) || val < 0) val = 0;
            updateSliderMax(sliderIndican, val, DEFAULT_INDICAN_MAX);
            sliderIndican.value = val;
            clearPresetSelection();
            calculate();
        });

        sliderIndican.addEventListener('input', () => {
            inputIndican.value = parseFloat(sliderIndican.value).toFixed(1);
            clearPresetSelection();
            calculate();
        });

        // Multiplier Inputs Sync
        inputMultiplier.addEventListener('input', () => {
            let val = parseFloat(inputMultiplier.value);
            if (isNaN(val) || val < 0) val = 0;
            updateSliderMax(sliderMultiplier, val, DEFAULT_MULTIPLIER_MAX);
            sliderMultiplier.value = val;
            clearPresetSelection();
            calculate();
        });

        sliderMultiplier.addEventListener('input', () => {
            inputMultiplier.value = parseFloat(sliderMultiplier.value).toFixed(1);
            clearPresetSelection();
            calculate();
        });

        // Presets Click
        presetButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                presetButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const indicanVal = parseFloat(btn.getAttribute('data-indican'));
                const multiplierVal = parseFloat(btn.getAttribute('data-multiplier'));
                
                updateSliderMax(sliderIndican, indicanVal, DEFAULT_INDICAN_MAX);
                updateSliderMax(sliderMultiplier, multiplierVal, DEFAULT_MULTIPLIER_MAX);
                
                inputIndican.value = indicanVal.toFixed(1);
                sliderIndican.value = indicanVal;
                
                inputMultiplier.value = multiplierVal.toFixed(1);
                sliderMultiplier.value = multiplierVal;
                
                calculate();
            });
        });

        // Accordions Toggle
        accordions.forEach(item => {
            const header = item.querySelector('.accordion-header');
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        });

        // History Actions
        btnSaveLog.addEventListener('click', saveCurrentToLog);
        btnClearHistory.addEventListener('click', clearAllHistory);
        btnExportCsv.addEventListener('click', exportToCSV);
    }

    // --- Core Calculation Logic ---
    function calculate() {
        const indican = parseFloat(inputIndican.value) || 0;
        const multiplier = parseFloat(inputMultiplier.value) || 0;
        
        const result = indican * multiplier;
        
        const previousVal = parseFloat(outputValue.textContent) || 0;
        outputValue.textContent = result.toFixed(1);
        
        if (Math.abs(previousVal - result) > 0.05) {
            outputValue.classList.remove('pulse');
            void outputValue.offsetWidth; // Force reflow to restart animation
            outputValue.classList.add('pulse');
        }

        const currentMaxIndican = parseFloat(sliderIndican.max) || DEFAULT_INDICAN_MAX;
        const currentMaxMultiplier = parseFloat(sliderMultiplier.max) || DEFAULT_MULTIPLIER_MAX;
        const dynamicMaxGauge = currentMaxIndican * currentMaxMultiplier;

        const gaugePercentage = Math.min(100, Math.max(0, (result / dynamicMaxGauge) * 100));
        gaugeFill.style.width = `${gaugePercentage}%`;
    }

    function updateSliderMax(slider, value, defaultMax) {
        let newMax = defaultMax;
        if (value > defaultMax) {
            // Round up to nearest 10 for neat increments/labels
            newMax = Math.ceil(value / 10) * 10;
        }
        slider.max = newMax;
        
        const suffix = slider.id.split('-')[1];
        const container = document.getElementById(`labels-${suffix}`);
        if (container) {
            const midLabel = container.querySelector('.mid-label');
            const maxLabel = container.querySelector('.max-label');
            if (midLabel) midLabel.textContent = (newMax / 2).toFixed(1);
            if (maxLabel) maxLabel.textContent = newMax.toFixed(1);
        }
    }

    function clearPresetSelection() {
        presetButtons.forEach(btn => btn.classList.remove('active'));
    }

    // --- History Log Management ---
    function loadHistory() {
        const storedHistory = localStorage.getItem('lime_calc_history');
        if (storedHistory) {
            try {
                history = JSON.parse(storedHistory);
            } catch (e) {
                history = [];
            }
        }
        renderHistory();
    }

    function renderHistory() {
        if (!tbodyHistory) return;
        tbodyHistory.innerHTML = '';
        
        if (history.length === 0) {
            historyEmptyState.style.display = 'flex';
            historyActions.style.display = 'none';
            return;
        }

        historyEmptyState.style.display = 'none';
        historyActions.style.display = 'flex';

        history.slice().reverse().forEach((entry, reverseIdx) => {
            const originalIdx = history.length - 1 - reverseIdx;
            
            const tr = document.createElement('tr');
            
            const timeTd = document.createElement('td');
            timeTd.textContent = entry.time;
            
            const indicanTd = document.createElement('td');
            indicanTd.textContent = entry.indican.toFixed(1);
            
            const multiplierTd = document.createElement('td');
            multiplierTd.textContent = entry.multiplier.toFixed(1);
            
            const resultTd = document.createElement('td');
            resultTd.style.fontWeight = '600';
            resultTd.textContent = entry.result.toFixed(1);
            
            const actionTd = document.createElement('td');
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.setAttribute('title', TRANSLATIONS[currentLang].deleteTitle);
            deleteBtn.setAttribute('aria-label', `${TRANSLATIONS[currentLang].deleteTitle} from ${entry.time}`);
            deleteBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            `;
            deleteBtn.addEventListener('click', () => deleteHistoryItem(originalIdx));
            actionTd.appendChild(deleteBtn);
            
            tr.appendChild(timeTd);
            tr.appendChild(indicanTd);
            tr.appendChild(multiplierTd);
            tr.appendChild(resultTd);
            tr.appendChild(actionTd);
            
            tbodyHistory.appendChild(tr);
        });
    }

    function saveCurrentToLog() {
        const indican = parseFloat(inputIndican.value) || 0;
        const multiplier = parseFloat(inputMultiplier.value) || 0;
        const result = indican * multiplier;
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        const entry = {
            time: timeStr,
            indican: indican,
            multiplier: multiplier,
            result: result
        };
        
        history.push(entry);
        localStorage.setItem('lime_calc_history', JSON.stringify(history));
        renderHistory();

        // Visual feedback on save button
        const originalHtml = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
            <span data-i18n="save-log">${TRANSLATIONS[currentLang]["save-log"]}</span>
        `;
        btnSaveLog.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        btnSaveLog.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${TRANSLATIONS[currentLang].saved}
        `;
        
        setTimeout(() => {
            btnSaveLog.style.background = '';
            btnSaveLog.innerHTML = originalHtml;
        }, 1200);
    }

    function deleteHistoryItem(index) {
        history.splice(index, 1);
        localStorage.setItem('lime_calc_history', JSON.stringify(history));
        renderHistory();
    }

    function clearAllHistory() {
        if (confirm(TRANSLATIONS[currentLang].confirmClear)) {
            history = [];
            localStorage.removeItem('lime_calc_history');
            renderHistory();
        }
    }

    // --- CSV Export Utility ---
    function exportToCSV() {
        if (history.length === 0) return;
        
        let csvContent = "data:text/csv;charset=utf-8,";
        
        // Headers (localized dynamically based on active language)
        const headers = [
            TRANSLATIONS[currentLang]["th-time"],
            TRANSLATIONS[currentLang]["th-indican"],
            TRANSLATIONS[currentLang]["th-multiplier"],
            TRANSLATIONS[currentLang]["th-limered"]
        ].join(",");
        csvContent += headers + "\n";
        
        // Rows
        history.forEach(entry => {
            csvContent += `"${entry.time}",${entry.indican},${entry.multiplier},${entry.result}\n`;
        });
        
        // Download Trigger
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `lime_red_calculation_log_${new Date().toISOString().slice(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
});
