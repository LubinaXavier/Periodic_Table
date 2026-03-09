const quizzes = {
  "Timeline history": [
    {q:"Who created the first periodic table?", options:["Mendeleev","Newton","Einstein","Curie"], answer:0},
    {q:"In which year was the periodic table introduced?", options:["1869","1900","1800","2000"], answer:0},
    {q:"Who discovered protons?", options:["Rutherford","Bohr","Dalton","Moseley"], answer:0},
    {q:"Who proposed atomic theory?", options:["Dalton","Rutherford","Einstein","Mendeleev"], answer:0},
    {q:"Who discovered electron?", options:["Thomson","Rutherford","Bohr","Einstein"], answer:0}
  ],
  "Alkali Metals": [
    {q:"Which is the lightest alkali metal?", options:["Lithium","Sodium","Potassium","Rubidium"], answer:0},
    {q:"Which alkali metal is used in street lights?", options:["Sodium","Lithium","Potassium","Cesium"], answer:0},
    {q:"Which alkali metal reacts most violently with water?", options:["Cesium","Sodium","Lithium","Potassium"], answer:0},
    {q:"Which alkali metal is in batteries?", options:["Sodium","Lithium","Rubidium","Cesium"], answer:1},
    {q:"What group are alkali metals in?", options:["Group 1","Group 2","Group 3","Group 4"], answer:0}
  ],
  "Alkaline Earth Metals":[
    {q:"Which of the following is an alkaline earth metal?",options:["Scandium","Magnesium"," Sodium","Iron"], answer:1},
    {q:"Alkaline earth metals have a valency of:",options:["1","2","3","4"], answer:1},
    {q:"Which alkaline earth metal is used in medicine?", options:["Beryllium","Magnesium","Calcium","Strontium"], answer:2},
    {q:"Which alkaline earth metal is used in fireworks?", options:["Calcium","Magnesium","Strontium","Barium"], answer:2},
    {q:"Which of the following elements is the RAREST alkaline earth metal?",options:["Magnesium","Calcium","Strontium","Radium"], answer:3}
  ],
  "Transition Metals":[
     {q:"Which of the following is NOT a transition metal?",options:["Sodium","Calcium","Copper","Zinc"],answer:1},
     {q:"Which element is in the d-block but not a transition metal?", options:["Zinc","Calcium","Scandium","Copper"], answer:1},
     {q:"Which transition metal ion is colorless in aqueous solution?", options:["Scandium","Titanium","Zinc","Copper"], answer:0},
     {q:"Which transition metal has the highest melting point?", options:["Iron","Tungsten","Copper","Silver"], answer:1},
    {q:"Which transition metal is used in jewelry?", options:["Gold","Iron","Nickel","Aluminium"], answer:0}
  ],
  "Halogens":[
    {q:"Which halogen is most reactive?",options:["Fluorine","Chlorine","Bromine","Iodine"],answer:0},
    {q:"Which halogen is used in disinfectants?", options:["Chlorine","Fluorine","Iodine","Bromine"], answer:0},
    {q:"Which halogen is used in photography?", options:["Iodine","Fluorine","Chlorine","Bromine"], answer:0},
    {q:"Which halogen is used in lighting?", options:["Neon","Iodine","Argon","Bromine"], answer:3},
    {q:"At room temperature, which halogen is a liquid?", options:["Fluorine","Chlorine","Bromine","Iodine"], answer:2}  
  ],
  "Noble Gases":[
    {q:"Which noble gas has the lowest boiling point?", options:["Helium","Neon","Argon","Krypton"], answer:0},
    {q:" What is the general electronic configuration of noble gases? ", options:["ns2 np6","ns2 np4","ns2 np5","ns2 np3"], answer:0},
    {q:"Which element is the most inert?", options:["Helium","Argon","Neon","Xenon"], answer:0},
    {q:"Which noble gas is used in lighting?", options:["Helium","Neon","Argon","Krypton"], answer:2},
    {q:"Which noble gas is the most abundant in the atmosphere",options:["Helium","Neon","Argon","Krypton"], answer:2}
  ],
  "Metals":[
    {q:"Which of the following is a physical property of most metals?",options:["Malleability","Color","Taste","Density"], answer:0},
    {q:"Which metal is liquid at room temperature?",options:["Mercury","Gallium","Cesium","Francium"], answer:0},
    {q:"Which metal is the best conductor of electricity?", options:["Silver","Copper","Aluminum","Gold"], answer:0},
    {q:"Which metal is commonly used for making aircraft bodies?", options:["Aluminum","Iron","Copper","Zinc"], answer:0},
    {q:"Which metal is most abundant in the Earth's crust?", options:["Aluminum","Iron","Calcium","Sodium"], answer:0}
  ],
  "Metalloids":[
    {q:"Which of the following is a metalloid?", options:["Boron","Calcium","Iron","Helium"], answer:0},
    {q:"Metalloids show properties of both metals and ?", options:["Nonmetals","Noble gases","Halogens","Lanthanides"], answer:0},
    {q:"Which metalloid is widely used in computer chips and semiconductors?", options:["Silicon","Arsenic","Boron","Tellurium"], answer:0},
    {q:"Which metalloid is poisonous and used in pesticides?", options:["Arsenic","Boron","Antimony","Silicon"], answer:0},
    {q:"Which metalloid is used in fireworks to give a green color?", options:["Boron","Germanium","Tellurium","Polonium"], answer:0}
  ],
  "Post-Transition Metals":[
    {q:"Which of the following is a post-transition metal?", options:["Aluminum","Iron","Copper","Nickel"], answer:0},
    {q:"Which post-transition metal is commonly used in making soft drink cans?", options:["Aluminum","Lead","Tin","Bismuth"], answer:0},
    {q:"Which post-transition metal is poisonous and was once used in water pipes?", options:["Lead","Aluminum","Tin","Thallium"], answer:0},
    {q:"Which post-transition metal is used to coat steel to prevent rusting?", options:["Tin","Zinc","Lead","Bismuth"], answer:0},
    {q:"Which post-transition metal is used in fire detection devices?", options:["Bismuth","Thallium","Aluminum","Lead"], answer:0}
  ],
  "Lanthanides":[
    {q:"Which lanthanide is used in cancer treatment via neutron capture therapy?", options:["Samarium","Europium","Cerium","Neodymium"], answer:0},
    {q:"Which lanthanide is commonly used in catalysts for petroleum refining?", options:["Cerium","Gadolinium","Samarium","Europium"], answer:0},
    {q:"Which lanthanide is used in making color TV and LED screens?", options:["Europium","Neodymium","Cerium","Gadolinium"], answer:0},
    {q:"Which lanthanide has magnetic properties useful in data storage?", options:["Gadolinium","Samarium","Neodymium","Cerium"], answer:1},
    {q:"Which lanthanide is used in strong laser materials?", options:["Neodymium","Cerium","Europium","Gadolinium"], answer:0}
  ],
  "Actinides":[
    {q:"Which actinoid is used as fuel in nuclear reactors?", options:["Uranium","Thorium","Plutonium","Neptunium"], answer:0},
    {q:"Which actinoid is artificially produced and highly radioactive?", options:["Plutonium","Uranium","Thorium","Actinium"], answer:0},
    {q:"Which actinoid is used in smoke detectors?", options:["Americium","Uranium","Thorium","Plutonium"], answer:0},
    {q:"Which actinoid is used as a neutron source in scientific research?", options:["Californium","Thorium","Uranium","Neptunium"], answer:0},
    {q:"Which actinoid is used in radiotherapy for cancer treatment?", options:["Actinium","Uranium","Plutonium","Thorium"], answer:0}
  ],
  "Periodic Table": [
    {q:"How many groups are in periodic table?", options:["18","7","10","20"], answer:0},
    {q:"How many periods are there?", options:["7","6","8","9"], answer:0},
    {q:"Who gave the modern periodic law?", options:["Moseley","Mendeleev","Rutherford","Dalton"], answer:0},
    {q:"What is the first element?", options:["Hydrogen","Helium","Lithium","Carbon"], answer:0},
    {q:"What is the last naturally occurring element?", options:["Uranium","Plutonium","Radon","Thorium"], answer:0}
  ]
};

let currentCategory = "";
let score = 0;
let userName = "";


function startQuiz(category) {
  currentCategory = category;
  score = 0;
  document.getElementById("categories").style.display = "none";
  document.getElementById("certificate").style.display = "none";
  
  showAllQuestions();
}

function showAllQuestions() {
  const quizBox = document.getElementById("quiz-container");
  quizBox.style.display = "block";

  const quiz = quizzes[currentCategory];

  quizBox.innerHTML = `<h2 style="color:darkblue;">${currentCategory}</h2>
    ${quiz.map((qObj, index) => `
      <div class="question-block" style="margin-bottom:20px;">
        <div class="question">${index + 1}. ${qObj.q}</div>
        <div class="options" style="font-size: 18px;">
          ${qObj.options.map((opt, i) => `<button onclick="checkAnswer(this, ${i}, ${index})">${opt}</button>`).join("")}
        </div>
        <div class="feedback" id="feedback-${index}" style="margin-top:5px;font-weight:bold;"></div>
      </div>
    `).join("")}
    <p id="total-score">Score: 0 / 5</p>
    <button class="back-btn" onclick="backToCategories()" style="font-size:18px;">Back to Categories</button>

  `;

  
}


function checkAnswer(button, choice, qIndex) {
  const quiz = quizzes[currentCategory];
  const correctIndex = quiz[qIndex].answer;
  const feedbackDiv = document.getElementById(`feedback-${qIndex}`);
  const optionButtons = button.parentNode.querySelectorAll("button");


  if (choice === correctIndex) {

    button.style.backgroundColor = "#4CAF50";
    button.style.color = "white";
    feedbackDiv.innerText = "Correct!";
    feedbackDiv.style.color = "#4CAF50";
    score++;
  } else {

    button.style.backgroundColor = "#f44336"; 
    button.style.color = "white";
    feedbackDiv.innerText = `Wrong! Correct answer: ${quiz[qIndex].options[correctIndex]}`;
    feedbackDiv.style.color = "#f44336";

 
  }

  document.getElementById("total-score").innerText = `Score: ${score} / 5`;
}


function backToCategories() {
  document.getElementById("quiz-container").style.display = "none";
  document.getElementById("categories").style.display = "flex";
}

