/* ========================================================
   SANJEEVANI CLINIC - FULL APP LOGIC & WORKSPACE ROUTING
   ======================================================== */

// Fictional Indian Medication Library
const INDIAN_MEDICINE_LIBRARY = [
    { name: "Tab. Dolo 650 mg (Paracetamol)", category: "Analgesic / Antipyretic", use: "Fever, Mild-to-moderate body pain", dosage: "1 t. - 0 - 1 t. (After Food) — SOS" },
    { name: "Cap. Pantocid 40 mg (Pantoprazole)", category: "Proton Pump Inhibitor (Antacid)", use: "GERD, hyperacidity, gas prevention", dosage: "1 t. - 0 - 0 (Before Breakfast) — x 5 Days" },
    { name: "Syr. Ascoril LS (Levo-salbutamol Syrup)", category: "Bronchodilator / Mucolytic", use: "Productive wet cough, chest wheezing", dosage: "2 tsp - 2 tsp - 2 tsp (TID after meals)" },
    { name: "Tab. Montair-FX (Fexofenadine + Montelukast)", category: "Anti-histaminic / Anti-allergy", use: "Running nose, cold, sneezing allergies", dosage: "0 - 0 - 1 t. (At Bedtime) — x 5 Days" },
    { name: "Tab. O2 (Ofloxacin + Ornidazole)", category: "Fluoroquinolone Antibiotic", use: "Loose motions, bacterial stomach infections", dosage: "1 t. - 0 - 1 t. (After Food) — x 3 Days" },
    { name: "Cap. Sporolac (Lactic Acid Probiotic)", category: "Nutraceutical / Probiotic", use: "Restoring gut flora, diarrhea support", dosage: "1 t. - 0 - 1 t. (With warm water) — x 5 Days" },
    { name: "Tab. Naxdom 250 (Naproxen + Domperidone)", category: "Anti-migraine / Pain relief", use: "Migraine aura headaches, unilateral throbbing", dosage: "1 t. - 0 - 0 (SOS at the onset of headache)" },
    { name: "Tab. Metrogyl 400 mg (Metronidazole)", category: "Anti-amoebic / Antibiotic", use: "Painful stomach cramps, amoebic dysentery", dosage: "1 t. - 1 t. - 1 t. (After Food) — x 5 Days" },
    { name: "Tab. Limcee 500 mg (Vitamin C chewable)", category: "Immunity booster supplement", use: "Immunity support, general recovery", dosage: "0 - 1 - 0 (Chewable after lunch) — x 10 Days" },
    { name: "Tab. Shelcal 500 mg (Calcium + Vit D3)", category: "Bone Supplement", use: "Joint pain, bone density deficiency", dosage: "0 - 0 - 1 t. (After Dinner) — x 30 Days" },
    { name: "Tab. Neurobion Forte (B-Complex)", category: "Vitamin Supplement", use: "Nerve weakness, chronic fatigue, tingling", dosage: "0 - 1 - 0 (After Lunch) — x 30 Days" }
];

// Fictional Pathology Presets
const DISEASE_DATABASE = {
    "Viral Fever": {
        diagnosis: "Acute Viral Pyrexia / Seasonal Fever",
        symptoms: "Sudden high temperature for 2 days with chills, shivering, body ache (myalgia), headache, and dry throat.",
        restDays: 3,
        followDays: 3,
        medicines: [
            { name: "Tab. Dolo 650 mg (Paracetamol)", dosage: "1 t. - 0 - 1 t. (After Food) — SOS in case of fever (>99°F)" },
            { name: "Cap. Pantocid 40 mg (Pantoprazole)", dosage: "1 t. - 0 - 0 (Before Breakfast) — x 5 Days (Early Morning)" },
            { name: "Tab. Limcee 500 mg (Vitamin C)", dosage: "0 - 1 - 0 (Chewable After Lunch) — x 10 Days" }
        ],
        tests: "- Complete Blood Count (CBC)\n- Widal Blood Test / Typhidot IgM",
        advice: "- Rest absolutely. Drink lukewarm water.\n- Sponge body with tap water if temperature is above 102°F."
    },
    "Cold & Cough": {
        diagnosis: "Upper Respiratory Tract Infection (URTI) / Flu",
        symptoms: "Persistent dry cough, throat pain/irritation, runny nose, constant sneezing, and chest congestion.",
        restDays: 3,
        followDays: 5,
        medicines: [
            { name: "Tab. Montair-FX (Montelukast + Fexofenadine)", dosage: "0 - 0 - 1 t. (After Dinner) — x 5 Days" },
            { name: "Syr. Ascoril LS (Levo-salbutamol Syrup)", dosage: "2 tsp - 2 tsp - 2 tsp (TID after meals) — x 5 Days" },
            { name: "Tab. Alerid 10 mg (Cetirizine)", dosage: "0 - 0 - 1 t. (At Bedtime) — SOS in case of excessive sneezing" }
        ],
        tests: "- Chest X-Ray (PA View)",
        advice: "- Avoid drinking cold beverages. Drink warm fluids.\n- Steam inhalation twice daily."
    },
    "Food Poisoning": {
        diagnosis: "Acute Gastroenteritis / Stomach Infection",
        symptoms: "Watery loose stools (4-5 episodes), severe abdominal cramping, nausea, vomiting, and extreme physical exhaustion.",
        restDays: 4,
        followDays: 2,
        medicines: [
            { name: "Tab. O2 (Ofloxacin + Ornidazole)", dosage: "1 t. - 0 - 1 t. (After Food) — x 3 Days" },
            { name: "Cap. Sporolac (Probiotic)", dosage: "1 t. - 0 - 1 t. (With lukewarm water) — x 5 Days" },
            { name: "Tab. Ondem 4 mg (Ondansetron)", dosage: "1 t. - 0 - 1 t. (30 minutes before food) — SOS in case of nausea" }
        ],
        tests: "- Stool Routine & Microscopy examination",
        advice: "- Eat plain curd rice, banana, and boiled food.\n- Avoid tea, coffee, and oily dishes."
    },
    "Migraine": {
        diagnosis: "Classical Migraine / Severe Hemicrania",
        symptoms: "One-sided throbbing headache, sensitivity to light (photophobia) and sound, and extreme nausea.",
        restDays: 2,
        followDays: 7,
        medicines: [
            { name: "Tab. Naxdom 250 (Naproxen + Domperidone)", dosage: "1 t. - 0 - 0 (SOS immediately at the onset of headache)" },
            { name: "Cap. Pantocid 40 mg (Pantoprazole)", dosage: "1 t. - 0 - 0 (Before Breakfast) — x 7 Days" }
        ],
        tests: "- Consultation with a Neurologist if pain persists",
        advice: "- Rest in a dark, quiet room.\n- Strictly turn off mobile screen/laptop exposure during headache."
    },
    "Stomach Infection": {
        diagnosis: "Amoebic Colitis / Acute Dysentery",
        symptoms: "Abdominal pain, rumbling sounds, bloating, and frequent painful stool mixed with mucus.",
        restDays: 3,
        followDays: 5,
        medicines: [
            { name: "Tab. Metrogyl 400 mg (Metronidazole)", dosage: "1 t. - 1 t. - 1 t. (After Food) — x 5 Days" },
            { name: "Tab. Cyclopam (Dicyclomine + Paracetamol)", dosage: "1 t. - 0 - 1 t. (After Food) — SOS for abdominal spasm" }
        ],
        tests: "- Routine stool culture & microscopy test",
        advice: "- Use boiled drinking water.\n- Avoid raw vegetables, salads, and outside junk food."
    }
};

// Fictional Patients database
const MOCK_PATIENTS = [
    { name: "Amit Patel", age: 29, gender: "Male", opd: "OPD-83245", diagnosis: "Acute Viral Pyrexia", rest: "3 Days" },
    { name: "Sunita Rao", age: 42, gender: "Female", opd: "OPD-10492", diagnosis: "Severe Cold & Dry Cough", rest: "3 Days" },
    { name: "Vikram Singh", age: 56, gender: "Male", opd: "OPD-29473", diagnosis: "Classical Migraine Headache", rest: "2 Days" },
    { name: "Pooja Sharma", age: 31, gender: "Female", opd: "OPD-94821", diagnosis: "Acute Gastroenteritis", rest: "4 Days" },
    { name: "Karan Malhotra", age: 24, gender: "Male", opd: "OPD-62914", diagnosis: "Amoebic Colitis Stomach Inf.", rest: "3 Days" }
];

// Active patient medicines list
let activeMedicines = [];
let currentDocType = 'prescription';
let signaturePadCanvas = null;
let signaturePadContext = null;
let isDrawing = false;

// ==========================================
// SYSTEM CORE INITIALIZER
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const consultDateInput = document.getElementById('consult-date-input');
    if (consultDateInput) consultDateInput.value = todayStr;
    
    generateBarcodeSVG();
    initSignatureCanvas();
    loadPreset('Viral Fever');
    populateDrugsDirectory();
    populateRegistryTable();
});

// ==========================================
// MODULAR REAL-TIME SYNC ENGINE
// ==========================================
function syncRealTime() {
    const name = document.getElementById('patient-name-input')?.value || 'Rahul Kumar Sharma';
    const age = document.getElementById('patient-age-input')?.value || '28';
    const gender = document.getElementById('patient-gender-input')?.value || 'Male';
    
    const bp = document.getElementById('bp-input')?.value || '120/80';
    const pulse = document.getElementById('pulse-input')?.value || '76';
    const temp = document.getElementById('temp-input')?.value || '98.6';
    const weight = document.getElementById('weight-input')?.value || '68';
    
    const symptoms = document.getElementById('symptoms-input')?.value || 'None';
    const diagnosis = document.getElementById('diagnosis-input')?.value || 'Under evaluation';
    const restDays = document.getElementById('rest-days-input')?.value || '3';
    
    const docName = document.getElementById('doctor-name-input')?.value || 'Dr. Ashish Verma';
    const docReg = document.getElementById('doctor-reg-input')?.value || 'MCI-84936';
    
    const consultRawDate = new Date();
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    const consultFormatted = consultRawDate.toLocaleDateString('en-GB', options).replace(/ /g, '-');
    
    const daysToAdd = parseInt(restDays) || 0;
    const endDateObj = new Date();
    endDateObj.setDate(endDateObj.getDate() + daysToAdd);
    const restEndFormatted = endDateObj.toLocaleDateString('en-GB', options).replace(/ /g, '-');
    
    const opdNum = document.getElementById('opd-num-input')?.value || 'OPD-49204';

    // Map Patient details to A4 Paper Elements (Only Name, Age, Gender)
    const paperPatientName = document.getElementById('paper-patient-name');
    if (paperPatientName) paperPatientName.innerText = name;
    
    const paperPatientAge = document.getElementById('paper-patient-age');
    if (paperPatientAge) paperPatientAge.innerText = age;
    
    const paperPatientGender = document.getElementById('paper-patient-gender');
    if (paperPatientGender) paperPatientGender.innerText = gender;
    
    const paperOpdNum = document.getElementById('paper-opd-num');
    if (paperOpdNum) paperOpdNum.innerText = opdNum;
    
    // Vitals
    const vitBP = document.getElementById('paper-vitals-bp');
    if (vitBP) vitBP.innerText = `${bp} mmHg`;
    const vitPulse = document.getElementById('paper-vitals-pulse');
    if (vitPulse) vitPulse.innerText = `${pulse} BPM`;
    const vitTemp = document.getElementById('paper-vitals-temp');
    if (vitTemp) vitTemp.innerText = `${temp} °F`;
    const vitWeight = document.getElementById('paper-vitals-weight');
    if (vitWeight) vitWeight.innerText = `${weight} Kg`;
    
    // Complaints
    const papSymp = document.getElementById('paper-symptoms');
    if (papSymp) papSymp.innerText = symptoms;
    
    const papDiag = document.getElementById('paper-diagnosis');
    if (papDiag) papDiag.innerText = diagnosis;
    
    // Doctor credentials
    const papDocName = document.getElementById('paper-doctor-name');
    if (papDocName) papDocName.innerText = docName.toUpperCase();
    const papDocReg = document.getElementById('paper-doctor-reg');
    if (papDocReg) papDocReg.innerText = `REG NO: ${docReg}`;
    
    // Sign & Stamp
    const sigFallback = document.getElementById('paper-signature-fallback');
    if (sigFallback) sigFallback.innerText = docName;
    const stampDocName = document.getElementById('paper-doctor-name-stamp');
    if (stampDocName) stampDocName.innerText = docName.toUpperCase();
    const stampDocReg = document.getElementById('paper-doctor-reg-stamp');
    if (stampDocReg) stampDocReg.innerText = `REG NO: ${docReg}`;

    // Certificate details
    const certPatientName = document.getElementById('paper-cert-patient-name');
    if (certPatientName) certPatientName.innerText = name;
    const certPatientAge = document.getElementById('paper-cert-patient-age');
    if (certPatientAge) certPatientAge.innerText = age;
    const certDisease = document.getElementById('paper-cert-disease');
    if (certDisease) certDisease.innerText = diagnosis;
    const certRestDays = document.getElementById('paper-cert-rest-days');
    if (certRestDays) certRestDays.innerText = restDays;
    const certStartDate = document.getElementById('paper-cert-start-date');
    if (certStartDate) certStartDate.innerText = consultFormatted;
    const certEndDate = document.getElementById('paper-cert-end-date');
    if (certEndDate) certEndDate.innerText = restEndFormatted;
}

// ==========================================
// DYNAMIC PRESETS AND FORM FILLERS
// ==========================================
function loadPreset(diseaseName) {
    const d = DISEASE_DATABASE[diseaseName];
    if (!d) return;
    
    const sympInput = document.getElementById('symptoms-input');
    if (sympInput) sympInput.value = d.symptoms;
    
    const diagInput = document.getElementById('diagnosis-input');
    if (diagInput) diagInput.value = d.diagnosis;
    
    const restInput = document.getElementById('rest-days-input');
    if (restInput) restInput.value = d.restDays;
    
    const followInput = document.getElementById('follow-days-input');
    if (followInput) followInput.value = d.followDays;
    
    // Save medicines to our global active state array
    activeMedicines = [...d.medicines];
    renderMedicinesList();
    
    const adviceContainer = document.getElementById('paper-general-advice');
    if (adviceContainer) {
        let adviceHTML = d.advice.split('\n').join('<br>');
        if (d.tests) {
            adviceHTML += `<br><br><strong class="text-slate-700">Advised Diagnostics:</strong><br>${d.tests.split('\n').join('<br>')}`;
        }
        adviceContainer.innerHTML = adviceHTML;
    }
    
    syncRealTime();
    showToast(`Preset loaded: ${diseaseName}`);
}

function renderMedicinesList() {
    const medContainer = document.getElementById('paper-medicines-list');
    if (!medContainer) return;
    
    medContainer.innerHTML = '';
    activeMedicines.forEach((med, index) => {
        const num = index + 1;
        const medDiv = document.createElement('div');
        medDiv.className = "pb-1 relative flex justify-between items-start group";
        
        const enableImperfection = document.getElementById('toggle-imperfection')?.checked ?? true;
        const tiltClass = enableImperfection ? (index % 2 === 0 ? 'rotate-[0.5deg] translate-x-[2px]' : 'rotate-[-0.3deg] -translate-x-[1px]') : '';
        
        medDiv.innerHTML = `
            <div>
                <p class="underline decoration-dotted underline-offset-4 font-bold tracking-wide ${tiltClass}">
                    ${num}. ${med.name}
                </p>
                <p class="text-[11px] text-slate-600 pl-5 font-handwriting-kalam opacity-90 -mt-0.5">
                    Dosage: ${med.dosage}
                </p>
            </div>
            <button onclick="deleteMedicine(${index})" class="text-rose-500 hover:text-rose-700 opacity-0 group-hover:opacity-100 transition text-xs cursor-pointer pr-2" title="Remove from parcha">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        medContainer.appendChild(medDiv);
    });
}

function deleteMedicine(idx) {
    activeMedicines.splice(idx, 1);
    renderMedicinesList();
    showToast("Medicine deleted from parcha");
}

function insertMedicineToPrescription(name, dosage) {
    activeMedicines.push({ name, dosage });
    renderMedicinesList();
    showToast(`Inserted to parcha: ${name.split(' (')[0]}`);
}

function handleDiseaseSelection() {
    const dropdown = document.getElementById('disease-dropdown');
    if (dropdown) loadPreset(dropdown.value);
}

function triggerRandomPatient() {
    const randomIdx = Math.floor(Math.random() * MOCK_PATIENTS.length);
    const pt = MOCK_PATIENTS[randomIdx];
    
    const nameInput = document.getElementById('patient-name-input');
    if (nameInput) nameInput.value = pt.name;
    
    const ageInput = document.getElementById('patient-age-input');
    if (ageInput) ageInput.value = pt.age;
    
    const genderInput = document.getElementById('patient-gender-input');
    if (genderInput) genderInput.value = pt.gender;
    
    generateNewSerialNumbers();
    syncRealTime();
    
    showToast("Randomized patient demographic values");
}

function generateNewSerialNumbers() {
    const randSerial = 'OPD-' + Math.floor(10000 + Math.random() * 90000);
    const opdInput = document.getElementById('opd-num-input');
    if (opdInput) opdInput.value = randSerial;
}

// ==========================================
// TAB SELECTORS
// ==========================================
function switchDocumentType(type) {
    currentDocType = type;
    
    const tabPrescription = document.getElementById('doc-tab-prescription');
    const tabLeave = document.getElementById('doc-tab-leave');
    
    const viewPrescription = document.getElementById('paper-prescription-view');
    const viewLeave = document.getElementById('paper-leave-view');
    
    if (type === 'prescription') {
        if (tabPrescription) tabPrescription.className = "flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition bg-teal-600 text-white shadow-xs";
        if (tabLeave) tabLeave.className = "flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition text-slate-500 hover:bg-slate-50";
        
        if (viewPrescription) viewPrescription.classList.remove('hidden');
        if (viewLeave) viewLeave.classList.add('hidden');
        
        showToast("OPD Prescription Slip View");
    } else {
        if (tabLeave) tabLeave.className = "flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition bg-teal-600 text-white shadow-xs";
        if (tabPrescription) tabPrescription.className = "flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition text-slate-500 hover:bg-slate-50";
        
        if (viewLeave) viewLeave.classList.remove('hidden');
        if (viewPrescription) viewPrescription.classList.add('hidden');
        
        showToast("Medical Certificate View");
    }
    
    syncRealTime();
}

// ==========================================
// INTERACTIVE GRAPHICAL STYLERS
// ==========================================
function applyCustomizer() {
    const paperEl = document.getElementById('prescription-paper');
    if (!paperEl) return;
    
    const inkColor = document.getElementById('ink-color-select')?.value || 'blue';
    const fontStyle = document.getElementById('font-style-select')?.value || 'kalam';
    const paperTheme = document.getElementById('paper-theme-select')?.value || 'white';
    
    const showSeal = document.getElementById('toggle-seal')?.checked ?? true;
    const showWatermark = document.getElementById('toggle-watermark')?.checked ?? true;
    
    // Remove themes
    paperEl.classList.remove('paper-theme-white', 'paper-theme-vintage', 'paper-theme-grid');
    
    if (paperTheme === 'white') paperEl.classList.add('paper-theme-white');
    else if (paperTheme === 'vintage') paperEl.classList.add('paper-theme-vintage');
    else if (paperTheme === 'grid') paperEl.classList.add('paper-theme-grid');
    
    // Dynamic handwriting texts
    const handwritingContainers = [
        document.getElementById('paper-patient-name'),
        document.getElementById('paper-patient-age'),
        document.getElementById('paper-patient-gender'),
        document.getElementById('paper-medicines-list'),
        document.getElementById('paper-symptoms'),
        document.getElementById('paper-diagnosis'),
        document.getElementById('paper-general-advice'),
        document.querySelector('#paper-leave-view .font-handwriting-kalam')
    ];
    
    handwritingContainers.forEach(el => {
        if (!el) return;
        el.classList.remove('font-handwriting-kalam', 'font-handwriting-caveat');
        el.classList.add(`font-handwriting-${fontStyle}`);
        
        el.classList.remove('ink-blue', 'ink-black', 'ink-green');
        el.classList.add(`ink-${inkColor}`);
    });

    const sealEl = document.getElementById('clinic-round-seal');
    if (sealEl) sealEl.style.opacity = showSeal ? '0.7' : '0';
    
    const stampEl = document.getElementById('doctor-stamp');
    if (stampEl) stampEl.style.opacity = showSeal ? '0.85' : '0';
    
    const watermarkEl = document.getElementById('paper-watermark');
    if (watermarkEl) watermarkEl.style.display = showWatermark ? 'flex' : 'none';
    
    syncRealTime();
}

function resetAllCustomizers() {
    document.getElementById('font-style-select').value = 'kalam';
    document.getElementById('ink-color-select').value = 'blue';
    document.getElementById('paper-theme-select').value = 'white';
    
    document.getElementById('toggle-seal').checked = true;
    document.getElementById('toggle-watermark').checked = true;
    document.getElementById('toggle-imperfection').checked = true;
    
    applyCustomizer();
    clearSignatureCanvas();
    showToast("Stylers reset successfully");
}

// ==========================================
// SVG BARCODE GENERATOR ENGINE
// ==========================================
function generateBarcodeSVG() {
    const container = document.getElementById('paper-barcode');
    if (!container) return;
    
    const opdText = document.getElementById('opd-num-input')?.value || 'OPD-49204';
    
    let svg = `<svg class="w-24 h-7" viewBox="0 0 100 35" preserveAspectRatio="none">`;
    svg += `<line x1="1" y1="2" x2="1" y2="28" stroke="black" stroke-width="0.8" />`;
    svg += `<line x1="2" y1="2" x2="2" y2="28" stroke="black" stroke-width="0.8" />`;
    
    for (let i = 4; i < 95; i += 2) {
        const val = Math.floor(Math.sin(i * 0.8) * 5) + Math.floor(Math.cos(i * 0.3) * 4);
        const strokeWidth = Math.abs(val) % 3 === 0 ? 1.5 : (Math.abs(val) % 2 === 0 ? 0.7 : 0.3);
        svg += `<line x1="${i}" y1="2" x2="${i}" y2="28" stroke="black" stroke-width="${strokeWidth}" />`;
    }
    
    svg += `<line x1="97" y1="2" x2="97" y2="28" stroke="black" stroke-width="0.8" />`;
    svg += `<line x1="98" y1="2" x2="98" y2="28" stroke="black" stroke-width="0.8" />`;
    svg += `<text x="50" y="34" font-family="monospace" font-size="5" font-weight="bold" fill="black" text-anchor="middle">${opdText.toUpperCase()}</text>`;
    svg += `</svg>`;
    
    container.innerHTML = svg;
}

// ==========================================
// HTML5 SIGNATURE CANVAS BRUSH
// ==========================================
function initSignatureCanvas() {
    signaturePadCanvas = document.getElementById('sig-canvas');
    if (!signaturePadCanvas) return;
    
    signaturePadContext = signaturePadCanvas.getContext('2d');
    
    signaturePadCanvas.addEventListener('mousedown', startDrawing);
    signaturePadCanvas.addEventListener('mousemove', drawStroke);
    signaturePadCanvas.addEventListener('mouseup', stopDrawing);
    signaturePadCanvas.addEventListener('mouseout', stopDrawing);
    
    signaturePadCanvas.addEventListener('touchstart', startDrawingTouch, { passive: false });
    signaturePadCanvas.addEventListener('touchmove', drawStrokeTouch, { passive: false });
    signaturePadCanvas.addEventListener('touchend', stopDrawing);
}

function startDrawing(e) {
    isDrawing = true;
    signaturePadContext.beginPath();
    
    const activeInk = document.getElementById('ink-color-select')?.value || 'blue';
    let strokeColor = '#1d4ed8';
    if (activeInk === 'black') strokeColor = '#0f172a';
    else if (activeInk === 'green') strokeColor = '#047857';
    
    signaturePadContext.strokeStyle = strokeColor;
    signaturePadContext.lineWidth = 2.2;
    signaturePadContext.lineCap = 'round';
    signaturePadContext.lineJoin = 'round';
    
    const rect = signaturePadCanvas.getBoundingClientRect();
    signaturePadContext.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function drawStroke(e) {
    if (!isDrawing) return;
    const rect = signaturePadCanvas.getBoundingClientRect();
    signaturePadContext.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    signaturePadContext.stroke();
    
    updatePrescriptionSignatureImg();
}

function startDrawingTouch(e) {
    e.preventDefault();
    isDrawing = true;
    signaturePadContext.beginPath();
    
    const activeInk = document.getElementById('ink-color-select')?.value || 'blue';
    let strokeColor = '#1d4ed8';
    if (activeInk === 'black') strokeColor = '#0f172a';
    else if (activeInk === 'green') strokeColor = '#047857';
    
    signaturePadContext.strokeStyle = strokeColor;
    signaturePadContext.lineWidth = 2.2;
    signaturePadContext.lineCap = 'round';
    
    const rect = signaturePadCanvas.getBoundingClientRect();
    const touch = e.touches[0];
    signaturePadContext.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
}

function drawStrokeTouch(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const rect = signaturePadCanvas.getBoundingClientRect();
    const touch = e.touches[0];
    signaturePadContext.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
    signaturePadContext.stroke();
    
    updatePrescriptionSignatureImg();
}

function stopDrawing() {
    isDrawing = false;
}

function clearSignatureCanvas() {
    if (!signaturePadContext || !signaturePadCanvas) return;
    signaturePadContext.clearRect(0, 0, signaturePadCanvas.width, signaturePadCanvas.height);
    
    const signatureImg = document.getElementById('paper-signature-img');
    const signatureFallback = document.getElementById('paper-signature-fallback');
    
    if (signatureImg) {
        signatureImg.src = '';
        signatureImg.classList.add('hidden');
    }
    if (signatureFallback) {
        signatureFallback.classList.remove('hidden');
    }
}

function updatePrescriptionSignatureImg() {
    const signatureImg = document.getElementById('paper-signature-img');
    const signatureFallback = document.getElementById('paper-signature-fallback');
    
    if (!signatureImg || !signaturePadCanvas) return;
    
    const dataUrl = signaturePadCanvas.toDataURL('image/png');
    signatureImg.src = dataUrl;
    
    signatureImg.classList.remove('hidden');
    if (signatureFallback) signatureFallback.classList.add('hidden');
}

// ==========================================
// DIRECTORY & REGISTRY LEDGER COMPILER
// ==========================================
function populateDrugsDirectory() {
    const grid = document.getElementById('directory-drug-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    INDIAN_MEDICINE_LIBRARY.forEach(drug => {
        const card = document.createElement('div');
        card.className = "bg-slate-50 border border-slate-200 p-4 rounded-xl hover:border-teal-500 hover:shadow-sm transition text-left space-y-2.5";
        
        card.innerHTML = `
            <div class="flex items-start justify-between">
                <div>
                    <span class="px-2 py-0.5 bg-teal-100 text-teal-800 rounded text-[8px] font-bold uppercase">${drug.category}</span>
                    <h4 class="font-extrabold text-slate-850 text-xs mt-1">${drug.name}</h4>
                </div>
                <button onclick="insertMedicineToPrescription('${drug.name}', '${drug.dosage}')" class="px-2.5 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-[10px] font-bold transition cursor-pointer">
                    <i class="fa-solid fa-plus mr-1"></i> Add
                </button>
            </div>
            <div class="text-[10px] space-y-0.5 text-slate-400 leading-normal">
                <p><strong class="text-slate-600">Indications:</strong> ${drug.use}</p>
                <p><strong class="text-slate-600">Standard dose:</strong> ${drug.dosage}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterDrugsDirectory() {
    const q = document.getElementById('search-drug-input').value.toLowerCase();
    const cards = document.querySelectorAll('#directory-drug-grid > div');
    
    cards.forEach((card, idx) => {
        const drug = INDIAN_MEDICINE_LIBRARY[idx];
        const match = drug.name.toLowerCase().includes(q) || drug.category.toLowerCase().includes(q) || drug.use.toLowerCase().includes(q);
        card.style.display = match ? 'block' : 'none';
    });
}

function populateRegistryTable() {
    const tbody = document.getElementById('registry-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    MOCK_PATIENTS.forEach(pt => {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50/80 border-b border-slate-100";
        
        tr.innerHTML = `
            <td class="p-3 font-mono text-slate-400 font-bold">${pt.opd}</td>
            <td class="p-3 text-slate-800">${pt.name}</td>
            <td class="p-3 text-slate-500">${pt.age} yrs / ${pt.gender}</td>
            <td class="p-3 text-slate-500">${pt.diagnosis}</td>
            <td class="p-3"><span class="px-2 py-0.5 bg-rose-100 text-rose-800 rounded-full text-[8px] font-bold uppercase">Pending</span></td>
            <td class="p-3 text-right">
                <button onclick="loadMockPatient('${pt.name}', ${pt.age}, '${pt.gender}', '${pt.opd}', '${pt.diagnosis}')" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-[10px] font-semibold cursor-pointer">
                    <i class="fa-solid fa-folder-open mr-1"></i> Load
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function loadMockPatient(name, age, gender, opd, diagnosis) {
    document.getElementById('patient-name-input').value = name;
    document.getElementById('patient-age-input').value = age;
    document.getElementById('patient-gender-input').value = gender;
    document.getElementById('opd-num-input').value = opd;
    document.getElementById('diagnosis-input').value = diagnosis;
    
    // Sync and change tab to generator workspace
    syncRealTime();
    switchAppTab('generator');
    showToast(`Loaded record for ${name}`);
}

// ==========================================
// UNIVERSAL SYSTEM PRINTING & EXPORT
// ==========================================
function triggerSystemPrint() {
    showToast("Opening system printing dialogues...");
    window.print();
}

function triggerPdfDownload() {
    const paperEl = document.getElementById('prescription-paper');
    if (!paperEl) return;
    
    showToast("Rendering high-definition vector PDF...");

    const opt = {
        scale: 2,
        useCORS: true,
        logging: false,
        allowTaint: true,
        backgroundColor: "#ffffff"
    };

    html2canvas(paperEl, opt).then(canvas => {
        const imgData = canvas.toDataURL('image/jpeg', 0.98);
        const { jsPDF } = window.jspdf;
        
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight, '', 'FAST');
        
        const pName = document.getElementById('patient-name-input')?.value || 'Patient';
        const fileTitle = `Sanjeevani_${pName.replace(/\s+/g, '_')}.pdf`;
        
        pdf.save(fileTitle);
        showToast(`PDF downloaded successfully: ${fileTitle}`);
    }).catch(err => {
        console.error("PDF Export Error: ", err);
        showToast("Rendering failed. Please click 'Print / Save PDF' instead.");
    });
}

// ==========================================
// SIMPLE TOAST NOTIFICATIONS ENGINE
// ==========================================
function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = "bg-slate-900/95 text-white text-xs px-4 py-3 rounded-xl shadow-lg flex items-center justify-between gap-3 border border-slate-800 pointer-events-auto transition-all duration-300 translate-y-10 opacity-0";
    
    toast.innerHTML = `
        <div class="flex items-center gap-2">
            <i class="fa-solid fa-circle-check text-emerald-400 text-sm"></i>
            <span class="font-bold">${msg}</span>
        </div>
        <button class="text-slate-400 hover:text-white" onclick="this.parentElement.remove()">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.remove('translate-y-10', 'opacity-0');
    }, 10);

    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}
