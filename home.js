const periodicTable = document.getElementById("periodic-table");
const popup = document.getElementById("popup");
const popupName = document.getElementById("popup-name");
const popupSymbol = document.getElementById("popup-symbol");
const popupNumber = document.getElementById("popup-number");
const popupMass = document.getElementById("popup-mass");
const popupCategory = document.getElementById("popup-category");
const popupDesc = document.getElementById("popup-desc");
const closePopup = document.getElementById("close-popup");


const categoryColors = {
    "alkali": "#FFCCCC",
    "alkaline-earth": "#FFDEDB",
    "transition-metal": "#CCE0FF",
    "lanthanide": "#D3FFFF",
    "actinide": "#CCFAE5",
    "post-transition-metal": "#D8F5D0",
    "metalloid": "#FFFFCC",
    "nonmetal": "#CCFFCC",
    "halogen": "#FFD9CC",
    "noble-gas": "#FFE6CC"
};


const textColorByCategory = {
    "alkali": "#AB0F00",
    "alkaline-earth": "#AB7700",
    "transition-metal": "#004A7F",
    "lanthanide": "#6A00AB",
    "actinide": "#AB4A00",
    "post-transition-metal": "#006A00",
    "metalloid": "#7F7F00",
    "nonmetal": "#006A00",
    "halogen": "#7F004A",
    "noble-gas": "#004A7F"
};


const elements = [
    { number: 1, symbol: "H", name: "Hydrogen", category: "nonmetal", mass: "1.008", description: "Lightest element and essential for life.", gridPos: { row: 1, col: 1 } },
    { number: 2, symbol: "He", name: "Helium", category: "noble-gas", mass: "4.0026", description: "Inert noble gas used in balloons.", gridPos: { row: 1, col: 18 } },
    { number: 3, symbol: "Li", name: "Lithium", category: "alkali", mass: "6.94", description: "Soft alkali metal used in batteries.", gridPos: { row: 2, col: 1 } },
    { number: 4, symbol: "Be", name: "Beryllium", category: "alkaline-earth", mass: "9.0122", description: "Light metal used in aerospace.", gridPos: { row: 2, col: 2 } },
    { number: 5, symbol: "B", name: "Boron", category: "metalloid", mass: "10.81", description: "Essential for plant growth.", gridPos: { row: 2, col: 13 } },
    { number: 6, symbol: "C", name: "Carbon", category: "nonmetal", mass: "12.011", description: "Basis of organic life.", gridPos: { row: 2, col: 14 } },
    { number: 7, symbol: "N", name: "Nitrogen", category: "nonmetal", mass: "14.007", description: "Major component of the atmosphere.", gridPos: { row: 2, col: 15 } },
    { number: 8, symbol: "O", name: "Oxygen", category: "nonmetal", mass: "15.999", description: "Essential for respiration.", gridPos: { row: 2, col: 16 } },
    { number: 9, symbol: "F", name: "Fluorine", category: "halogen", mass: "18.998", description: "Highly reactive halogen.", gridPos: { row: 2, col: 17 } },
    { number: 10, symbol: "Ne", name: "Neon", category: "noble-gas", mass: "20.180", description: "Inert noble gas used in lights.", gridPos: { row: 2, col: 18 } },

    { number: 11, symbol: "Na", name: "Sodium", category: "alkali", mass: "22.990", description: "Soft metal used in salts.", gridPos: { row: 3, col: 1 } },
    { number: 12, symbol: "Mg", name: "Magnesium", category: "alkaline-earth", mass: "24.305", description: "Lightweight metal.", gridPos: { row: 3, col: 2 } },
    { number: 13, symbol: "Al", name: "Aluminium", category: "post-transition-metal", mass: "26.982", description: "Light metal used in packaging.", gridPos: { row: 3, col: 13 } },
    { number: 14, symbol: "Si", name: "Silicon", category: "metalloid", mass: "28.085", description: "Used in electronics and glass.", gridPos: { row: 3, col: 14 } },
    { number: 15, symbol: "P", name: "Phosphorus", category: "nonmetal", mass: "30.974", description: "Important for energy transfer.", gridPos: { row: 3, col: 15 } },
    { number: 16, symbol: "S", name: "Sulfur", category: "nonmetal", mass: "32.06", description: "Used in fertilizers and chemicals.", gridPos: { row: 3, col: 16 } },
    { number: 17, symbol: "Cl", name: "Chlorine", category: "halogen", mass: "35.45", description: "Used in disinfectants.", gridPos: { row: 3, col: 17 } },
    { number: 18, symbol: "Ar", name: "Argon", category: "noble-gas", mass: "39.948", description: "Inert gas used in lighting.", gridPos: { row: 3, col: 18 } },

    { number: 19, symbol: "K", name: "Potassium", category: "alkali", mass: "39.098", description: "Essential for nerve function.", gridPos: { row: 4, col: 1 } },
    { number: 20, symbol: "Ca", name: "Calcium", category: "alkaline-earth", mass: "40.078", description: "Important for bones.", gridPos: { row: 4, col: 2 } },
    { number: 21, symbol: "Sc", name: "Scandium", category: "transition-metal", mass: "44.956", description: "Used in aerospace alloys.", gridPos: { row: 4, col: 3 } },
    { number: 22, symbol: "Ti", name: "Titanium", category: "transition-metal", mass: "47.867", description: "Strong and corrosion-resistant.", gridPos: { row: 4, col: 4 } },
    { number: 23, symbol: "V", name: "Vanadium", category: "transition-metal", mass: "50.942", description: "Used in steel alloys.", gridPos: { row: 4, col: 5 } },
    { number: 24, symbol: "Cr", name: "Chromium", category: "transition-metal", mass: "51.996", description: "Used for plating metals.", gridPos: { row: 4, col: 6 } },
    { number: 25, symbol: "Mn", name: "Manganese", category: "transition-metal", mass: "54.938", description: "Strengthens steel.", gridPos: { row: 4, col: 7 } },
    { number: 26, symbol: "Fe", name: "Iron", category: "transition-metal", mass: "55.845", description: "Key component of steel.", gridPos: { row: 4, col: 8 } },
    { number: 27, symbol: "Co", name: "Cobalt", category: "transition-metal", mass: "58.933", description: "Used in magnets.", gridPos: { row: 4, col: 9 } },
    { number: 28, symbol: "Ni", name: "Nickel", category: "transition-metal", mass: "58.693", description: "Used in coins and alloys.", gridPos: { row: 4, col: 10 } },
    { number: 29, symbol: "Cu", name: "Copper", category: "transition-metal", mass: "63.546", description: "Conducts electricity.", gridPos: { row: 4, col: 11 } },
    { number: 30, symbol: "Zn", name: "Zinc", category: "transition-metal", mass: "65.38", description: "Used to prevent rusting.", gridPos: { row: 4, col: 12 } },
    { number: 31, symbol: "Ga", name: "Gallium", category: "post-transition-metal", mass: "69.723", description: "Melts in your hand.", gridPos: { row: 4, col: 13 } },
    { number: 32, symbol: "Ge", name: "Germanium", category: "metalloid", mass: "72.630", description: "Used in semiconductors.", gridPos: { row: 4, col: 14 } },
    { number: 33, symbol: "As", name: "Arsenic", category: "metalloid", mass: "74.922", description: "Toxic element.", gridPos: { row: 4, col: 15 } },
    { number: 34, symbol: "Se", name: "Selenium", category: "nonmetal", mass: "78.971", description: "Used in electronics.", gridPos: { row: 4, col: 16 } },
    { number: 35, symbol: "Br", name: "Bromine", category: "halogen", mass: "79.904", description: "Used in flame retardants.", gridPos: { row: 4, col: 17 } },
    { number: 36, symbol: "Kr", name: "Krypton", category: "noble-gas", mass: "83.798", description: "Used in lighting.", gridPos: { row: 4, col: 18 } },

    { number: 37, symbol: "Rb", name: "Rubidium", category: "alkali", mass: "85.468", description: "Highly reactive metal.", gridPos: { row: 5, col: 1 } },
    { number: 38, symbol: "Sr", name: "Strontium", category: "alkaline-earth", mass: "87.62", description: "Used in fireworks.", gridPos: { row: 5, col: 2 } },
    { number: 39, symbol: "Y", name: "Yttrium", category: "transition-metal", mass: "88.906", description: "Used in superconductors.", gridPos: { row: 5, col: 3 } },
    { number: 40, symbol: "Zr", name: "Zirconium", category: "transition-metal", mass: "91.224", description: "Resists corrosion.", gridPos: { row: 5, col: 4 } },
    { number: 41, symbol: "Nb", name: "Niobium", category: "transition-metal", mass: "92.906", description: "Used in alloys.", gridPos: { row: 5, col: 5 } },
    { number: 42, symbol: "Mo", name: "Molybdenum", category: "transition-metal", mass: "95.95", description: "Strengthens steel.", gridPos: { row: 5, col: 6 } },
    { number: 43, symbol: "Tc", name: "Technetium", category: "transition-metal", mass: "(98)", description: "Radioactive element.", gridPos: { row: 5, col: 7 } },
    { number: 44, symbol: "Ru", name: "Ruthenium", category: "transition-metal", mass: "101.07", description: "Used in electronics.", gridPos: { row: 5, col: 8 } },
    { number: 45, symbol: "Rh", name: "Rhodium", category: "transition-metal", mass: "102.91", description: "Used in catalysts.", gridPos: { row: 5, col: 9 } },
    { number: 46, symbol: "Pd", name: "Palladium", category: "transition-metal", mass: "106.42", description: "Used in catalytic converters.", gridPos: { row: 5, col: 10 } },
    { number: 47, symbol: "Ag", name: "Silver", category: "transition-metal", mass: "107.87", description: "Highly conductive metal.", gridPos: { row: 5, col: 11 } },
    { number: 48, symbol: "Cd", name: "Cadmium", category: "transition-metal", mass: "112.41", description: "Used in batteries.", gridPos: { row: 5, col: 12 } },
    { number: 49, symbol: "In", name: "Indium", category: "post-transition-metal", mass: "114.82", description: "Soft metal used in electronics.", gridPos: { row: 5, col: 13 } },
    { number: 50, symbol: "Sn", name: "Tin", category: "post-transition-metal", mass: "118.71", description: "Used in alloys.", gridPos: { row: 5, col: 14 } },
    { number: 51, symbol: "Sb", name: "Antimony", category: "metalloid", mass: "121.76", description: "Used in semiconductors.", gridPos: { row: 5, col: 15 } },
    { number: 52, symbol: "Te", name: "Tellurium", category: "metalloid", mass: "127.60", description: "Used in alloys.", gridPos: { row: 5, col: 16 } },
    { number: 53, symbol: "I", name: "Iodine", category: "halogen", mass: "126.90", description: "Essential for thyroid health.", gridPos: { row: 5, col: 17 } },
    { number: 54, symbol: "Xe", name: "Xenon", category: "noble-gas", mass: "131.29", description: "Used in lamps.", gridPos: { row: 5, col: 18 } },

    { number: 55, symbol: "Cs", name: "Cesium", category: "alkali", mass: "132.91", description: "Highly reactive metal.", gridPos: { row: 6, col: 1 } },
    { number: 56, symbol: "Ba", name: "Barium", category: "alkaline-earth", mass: "137.33", description: "Used in drilling fluids.", gridPos: { row: 6, col: 2 } },
    { number: 57, symbol: "La", name: "Lanthanum", category: "lanthanide", mass: "138.91", description: "Used in lighting and glass.", gridPos: { row: 6, col: 3 } },
    { number: 58, symbol: "Ce", name: "Cerium", category: "lanthanide", mass: "140.12", description: "Used in catalytic converters.", gridPos: { row: 9, col: 3 } },
    { number: 59, symbol: "Pr", name: "Praseodymium", category: "lanthanide", mass: "140.91", description: "Used in magnets.", gridPos: { row: 9, col: 4 } },
    { number: 60, symbol: "Nd", name: "Neodymium", category: "lanthanide", mass: "144.24", description: "Used in strong magnets.", gridPos: { row: 9, col: 5 } },
    { number: 61, symbol: "Pm", name: "Promethium", category: "lanthanide", mass: "(145)", description: "Radioactive element.", gridPos: { row: 9, col: 6 } },
    { number: 62, symbol: "Sm", name: "Samarium", category: "lanthanide", mass: "150.36", description: "Used in magnets.", gridPos: { row: 9, col: 7 } },
    { number: 63, symbol: "Eu", name: "Europium", category: "lanthanide", mass: "151.96", description: "Used in phosphors.", gridPos: { row: 9, col: 8 } },
    { number: 64, symbol: "Gd", name: "Gadolinium", category: "lanthanide", mass: "157.25", description: "Used in MRI contrast agents.", gridPos: { row: 9, col: 9 } },
    { number: 65, symbol: "Tb", name: "Terbium", category: "lanthanide", mass: "158.93", description: "Used in electronics.", gridPos: { row: 9, col: 10 } },
    { number: 66, symbol: "Dy", name: "Dysprosium", category: "lanthanide", mass: "162.50", description: "Used in magnets.", gridPos: { row: 9, col: 11 } },
    { number: 67, symbol: "Ho", name: "Holmium", category: "lanthanide", mass: "164.93", description: "Used in magnets.", gridPos: { row: 9, col: 12 } },
    { number: 68, symbol: "Er", name: "Erbium", category: "lanthanide", mass: "167.26", description: "Used in optical fibers.", gridPos: { row: 9, col: 13 } },
    { number: 69, symbol: "Tm", name: "Thulium", category: "lanthanide", mass: "168.93", description: "Rare lanthanide metal.", gridPos: { row: 9, col: 14 } },
    { number: 70, symbol: "Yb", name: "Ytterbium", category: "lanthanide", mass: "173.05", description: "Used in lasers.", gridPos: { row: 9, col: 15 } },
    { number: 71, symbol: "Lu", name: "Lutetium", category: "lanthanide", mass: "174.97", description: "Dense metal.", gridPos: { row: 9, col: 16 } },

    { number: 72, symbol: "Hf", name: "Hafnium", category: "transition-metal", mass: "178.49", description: "Used in nuclear reactors.", gridPos: { row: 6, col: 4 } },
    { number: 73, symbol: "Ta", name: "Tantalum", category: "transition-metal", mass: "180.95", description: "Used in electronics.", gridPos: { row: 6, col: 5 } },
    { number: 74, symbol: "W", name: "Tungsten", category: "transition-metal", mass: "183.84", description: "Highest melting point.", gridPos: { row: 6, col: 6 } },
    { number: 75, symbol: "Re", name: "Rhenium", category: "transition-metal", mass: "186.21", description: "Used in high-temperature alloys.", gridPos: { row: 6, col: 7 } },
    { number: 76, symbol: "Os", name: "Osmium", category: "transition-metal", mass: "190.23", description: "Very dense metal.", gridPos: { row: 6, col: 8 } },
    { number: 77, symbol: "Ir", name: "Iridium", category: "transition-metal", mass: "192.22", description: "Corrosion-resistant metal.", gridPos: { row: 6, col: 9 } },
    { number: 78, symbol: "Pt", name: "Platinum", category: "transition-metal", mass: "195.08", description: "Precious metal used in catalysts.", gridPos: { row: 6, col: 10 } },
    { number: 79, symbol: "Au", name: "Gold", category: "transition-metal", mass: "196.97", description: "Precious metal used in jewelry.", gridPos: { row: 6, col: 11 } },
    { number: 80, symbol: "Hg", name: "Mercury", category: "transition-metal", mass: "200.59", description: "Liquid metal at room temperature.", gridPos: { row: 6, col: 12 } },
    { number: 81, symbol: "Tl", name: "Thallium", category: "post-transition-metal", mass: "204.38", description: "Used in electronics.", gridPos: { row: 6, col: 13 } },
    { number: 82, symbol: "Pb", name: "Lead", category: "post-transition-metal", mass: "207.2", description: "Heavy metal, toxic.", gridPos: { row: 6, col: 14 } },
    { number: 83, symbol: "Bi", name: "Bismuth", category: "post-transition-metal", mass: "208.98", description: "Low-toxicity metal.", gridPos: { row: 6, col: 15 } },
    { number: 84, symbol: "Po", name: "Polonium", category: "metalloid", mass: "(209)", description: "Radioactive element.", gridPos: { row: 6, col: 16 } },
    { number: 85, symbol: "At", name: "Astatine", category: "halogen", mass: "(210)", description: "Rare radioactive halogen.", gridPos: { row: 6, col: 17 } },
    { number: 86, symbol: "Rn", name: "Radon", category: "noble-gas", mass: "(222)", description: "Radioactive noble gas.", gridPos: { row: 6, col: 18 } },

    { number: 87, symbol: "Fr", name: "Francium", category: "alkali", mass: "(223)", description: "Highly radioactive metal.", gridPos: { row: 7, col: 1 } },
    { number: 88, symbol: "Ra", name: "Radium", category: "alkaline-earth", mass: "(226)", description: "Radioactive alkaline metal.", gridPos: { row: 7, col: 2 } },
    { number: 89, symbol: "Ac", name: "Actinium", category: "actinide", mass: "(227)", description: "Radioactive metal.", gridPos: { row: 7, col: 3 } },
    { number: 90, symbol: "Th", name: "Thorium", category: "actinide", mass: "232.04", description: "Used as nuclear fuel.", gridPos: { row: 10, col: 3 } },
    { number: 91, symbol: "Pa", name: "Protactinium", category: "actinide", mass: "231.04", description: "Rare radioactive metal.", gridPos: { row: 10, col: 4 } },
    { number: 92, symbol: "U", name: "Uranium", category: "actinide", mass: "238.03", description: "Used in nuclear reactors.", gridPos: { row: 10, col: 5 } },
    { number: 93, symbol: "Np", name: "Neptunium", category: "actinide", mass: "(237)", description: "Radioactive element.", gridPos: { row: 10, col: 6 } },
    { number: 94, symbol: "Pu", name: "Plutonium", category: "actinide", mass: "(244)", description: "Used in nuclear weapons.", gridPos: { row: 10, col: 7 } },
    { number: 95, symbol: "Am", name: "Americium", category: "actinide", mass: "(243)", description: "Used in smoke detectors.", gridPos: { row: 10, col: 8 } },
    { number: 96, symbol: "Cm", name: "Curium", category: "actinide", mass: "(247)", description: "Radioactive element.", gridPos: { row: 10, col: 9 } },
    { number: 97, symbol: "Bk", name: "Berkelium", category: "actinide", mass: "(247)", description: "Synthetic radioactive element.", gridPos: { row: 10, col: 10 } },
    { number: 98, symbol: "Cf", name: "Californium", category: "actinide", mass: "(251)", description: "Used in research.", gridPos: { row: 10, col: 11 } },
    { number: 99, symbol: "Es", name: "Einsteinium", category: "actinide", mass: "(252)", description: "Synthetic element.", gridPos: { row: 10, col: 12 } },
    { number: 100, symbol: "Fm", name: "Fermium", category: "actinide", mass: "(257)", description: "Radioactive element.", gridPos: { row: 10, col: 13 } },
    { number: 101, symbol: "Md", name: "Mendelevium", category: "actinide", mass: "(258)", description: "Synthetic radioactive element.", gridPos: { row: 10, col: 14 } },
    { number: 102, symbol: "No", name: "Nobelium", category: "actinide", mass: "(259)", description: "Synthetic element.", gridPos: { row: 10, col: 15 } },
    { number: 103, symbol: "Lr", name: "Lawrencium", category: "actinide", mass: "(262)", description: "Heavy synthetic element.", gridPos: { row: 10, col: 16 } },

    { number: 104, symbol: "Rf", name: "Rutherfordium", category: "transition-metal", mass: "(267)", description: "Synthetic element.", gridPos: { row: 7, col: 4 } },
    { number: 105, symbol: "Db", name: "Dubnium", category: "transition-metal", mass: "(270)", description: "Synthetic element.", gridPos: { row: 7, col: 5 } },
    { number: 106, symbol: "Sg", name: "Seaborgium", category: "transition-metal", mass: "(271)", description: "Synthetic element.", gridPos: { row: 7, col: 6 } },
    { number: 107, symbol: "Bh", name: "Bohrium", category: "transition-metal", mass: "(270)", description: "Synthetic element.", gridPos: { row: 7, col: 7 } },
    { number: 108, symbol: "Hs", name: "Hassium", category: "transition-metal", mass: "(277)", description: "Synthetic element.", gridPos: { row: 7, col: 8 } },
    { number: 109, symbol: "Mt", name: "Meitnerium", category: "transition-metal", mass: "(278)", description: "Synthetic element.", gridPos: { row: 7, col: 9 } },
    { number: 110, symbol: "Ds", name: "Darmstadtium", category: "transition-metal", mass: "(281)", description: "Synthetic element.", gridPos: { row: 7, col: 10 } },
    { number: 111, symbol: "Rg", name: "Roentgenium", category: "transition-metal", mass: "(282)", description: "Synthetic element.", gridPos: { row: 7, col: 11 } },
    { number: 112, symbol: "Cn", name: "Copernicium", category: "transition-metal", mass: "(285)", description: "Synthetic element.", gridPos: { row: 7, col: 12 } },
    { number: 113, symbol: "Nh", name: "Nihonium", category: "post-transition-metal", mass: "(286)", description: "Synthetic element.", gridPos: { row: 7, col: 13 } },
    { number: 114, symbol: "Fl", name: "Flerovium", category: "post-transition-metal", mass: "(289)", description: "Synthetic element.", gridPos: { row: 7, col: 14 } },
    { number: 115, symbol: "Mc", name: "Moscovium", category: "post-transition-metal", mass: "(290)", description: "Synthetic element.", gridPos: { row: 7, col: 15 } },
    { number: 116, symbol: "Lv", name: "Livermorium", category: "post-transition-metal", mass: "(293)", description: "Synthetic element.", gridPos: { row: 7, col: 16 } },
    { number: 117, symbol: "Ts", name: "Tennessine", category: "halogen", mass: "(294)", description: "Synthetic element.", gridPos: { row: 7, col: 17 } },
    { number: 118, symbol: "Og", name: "Oganesson", category: "noble-gas", mass: "(294)", description: "Synthetic noble gas.", gridPos: { row: 7, col: 18 } }
];



elements.forEach(el => {
    const div = document.createElement("div");
    div.classList.add("element");
    div.style.gridRow = el.gridPos.row;
    div.style.gridColumn = el.gridPos.col;
    div.style.backgroundColor = categoryColors[el.category];
    div.style.color = textColorByCategory[el.category];   

    div.innerHTML = `
        <div class="element-number">${el.number}</div>
        <div class="element-symbol">${el.symbol}</div>
        <div class="element-name">${el.name}</div>`;

    div.addEventListener("click", () => {
        popupSymbol.textContent = el.symbol;
        popupName.textContent = el.name;
        popupNumber.textContent = `Atomic Number: ${el.number}`;
        popupMass.textContent = `Mass: ${el.mass}`;
        popupCategory.textContent = `Category: ${el.category}`;
        popupDesc.textContent = el.description;

        popup.classList.add("show");
    });

    periodicTable.appendChild(div);
});

closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
});
