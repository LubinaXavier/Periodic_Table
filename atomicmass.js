
const atomicMasses = {
  H: 1.008, He: 4.00, Li: 6.94, Be: 9.01, B: 10.81, C: 12.01,
  N: 14.01, O: 16.00, F: 19.00, Ne: 20.18, Na: 22.99, Mg: 24.31,
  Al: 26.98, Si: 28.09, P: 30.97, S: 32.06, Cl: 35.45, K: 39.10,
  Ca: 40.08, Fe: 55.85, Cu: 63.55, Zn: 65.38, Ag: 107.87, I: 126.90
};

const compounds = {
  "Water (H₂O)": { elements: ["H", "O"], counts: [2, 1] },
  "Carbon Dioxide (CO₂)": { elements: ["C", "O"], counts: [1, 2] },
  "Methane (CH₄)": { elements: ["C", "H"], counts: [1, 4] },
  "Ammonia (NH₃)": { elements: ["N", "H"], counts: [1, 3] },
  "Sulfur Trioxide (SO₃)": { elements: ["S", "O"], counts: [1, 3] },
  "Sodium Chloride (NaCl)": { elements: ["Na", "Cl"], counts: [1, 1] },
  "Sulfur Dioxide (SO₂)": { elements: ["S", "O"], counts: [1, 2] },
  "Hydrogen Peroxide (H₂O₂)": { elements: ["H", "O"], counts: [2, 2] },
  "Potassium Hydroxide (KOH)": { elements: ["K", "O", "H"], counts: [1, 1, 1] },
  "Calcium Carbonate (CaCO₃)": { elements: ["Ca", "C", "O"], counts: [1, 1, 3] },
  "Glucose (C₆H₁₂O₆)": { elements: ["C", "H", "O"], counts: [6, 12, 6] },
  "Ethanol (C₂H₆O)": { elements: ["C", "H", "O"], counts: [2, 6, 1] },
  "Methanol (CH₄O)": { elements: ["C", "H", "O"], counts: [1, 4, 1] },
  "Sulfuric Acid (H₂SO₄)": { elements: ["H", "S", "O"], counts: [2, 1, 4] },
  "Nitric Acid (HNO₃)": { elements: ["H", "N", "O"], counts: [1, 1, 3] },
  "Phosphoric Acid (H₃PO₄)": { elements: ["H", "P", "O"], counts: [3, 1, 4] },
  "Ammonium Nitrate (NH₄NO₃)": { elements: ["N", "H", "O"], counts: [2, 4, 3] },
  "Iron(III) Oxide (Fe₂O₃)": { elements: ["Fe", "O"], counts: [2, 3] },
  "Zinc Oxide (ZnO)": { elements: ["Zn", "O"], counts: [1, 1] },
  "Silver Nitrate (AgNO₃)": { elements: ["Ag", "N", "O"], counts: [1, 1, 3] },
  "Calcium Hydroxide (Ca(OH)₂)": { elements: ["Ca", "O", "H"], counts: [1, 2, 2] },
  "Copper(II) Sulfate (CuSO₄)": { elements: ["Cu", "S", "O"], counts: [1, 1, 4] },
  "Sodium Bicarbonate (NaHCO₃)": { elements: ["Na", "H", "C", "O"], counts: [1, 1, 1, 3] },
  "Potassium Nitrate (KNO₃)": { elements: ["K", "N", "O"], counts: [1, 1, 3] },
  "Magnesium Oxide (MgO)": { elements: ["Mg", "O"], counts: [1, 1] },
  "Aluminum Oxide (Al₂O₃)": { elements: ["Al", "O"], counts: [2, 3] }
};


const select = document.getElementById("compoundSelect");
for (let name in compounds) {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  select.appendChild(option);
}

function calculateMass() {
  const compoundName = select.value;
  
  const data = compounds[compoundName];
  const elements = data.elements;
  const counts = data.counts;

  let total = 0;
  const stepsDiv = document.getElementById("steps");
  stepsDiv.innerHTML = "";


  const formulaBox = document.createElement("div");
  formulaBox.className = "formula-box";
  formulaBox.innerHTML = "<h3>Compound Selected: " + compoundName + "</h3>";
  stepsDiv.appendChild(formulaBox);


  const step1 = document.createElement("div");
  step1.className = "step-card";
  step1.innerHTML = "<h4>Step 1: Identify Elements</h4><p>" + elements.join(", ") + "</p>";
  stepsDiv.appendChild(step1);


  const step2 = document.createElement("div");
  step2.className = "step-card";
  step2.innerHTML = "<h4>Step 2: Count Atoms</h4>";
  for (let i = 0; i < elements.length; i++) {
    const p = document.createElement("p");
    p.innerText = elements[i] + " = " + counts[i] + " atom(s)";
    step2.appendChild(p);
  }
  stepsDiv.appendChild(step2);

  
  const step3 = document.createElement("div");
  step3.className = "step-card";
  step3.innerHTML = "<h4>Step 3: Multiply Atoms * Atomic Mass</h4>";
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const count = counts[i];
    const mass = atomicMasses[el] * count;
    total += mass;
    const p = document.createElement("p");
    p.innerHTML = el + ": " + count + " × " + atomicMasses[el] + " = <span class='highlight'>" + mass.toFixed(2) + "</span>";
    step3.appendChild(p);
  }
  stepsDiv.appendChild(step3);


  const step4 = document.createElement("div");
  step4.className = "step-card";
  step4.innerHTML = "<h4>Step 4: Add Them Together</h4><p>Total = <span class='highlight'>" + total.toFixed(2) + "</span></p>";
  stepsDiv.appendChild(step4);

 
  const result = document.createElement("div");
  result.className = "result-box";
  result.innerText = "Atomic Mass of " + compoundName + " = " + total.toFixed(2) + " u";
  stepsDiv.appendChild(result);
}
