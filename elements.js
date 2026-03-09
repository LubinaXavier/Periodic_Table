    const elements = [
        {
            symbol: "Au",
            name: "Gold",
            number: 79,
            mass: "196.97",
            fact: "A single ounce of gold can be stretched into a gold thread 5 miles long!",
            question: "What is the electron configuration of Gold?",
            answer: "The electron configuration of Gold is [Xe] 4f14 5d10 6s1."
        },
        {
            symbol: "Fe",
            name: "Iron",
            number: 26,
            mass: "55.85",
            fact: "Iron is the most abundant element on Earth by mass!",
            question: "Which property makes iron useful in construction?",
            answer: "Iron's strength and durability make it useful in construction."
        },
        {
            symbol: "O",
            name: "Oxygen",
            number: 8,
            mass: "15.999",
            fact: "Oxygen makes up about 21% of Earth's atmosphere.",
            question: "Why is oxygen essential for life?",
            answer: "It is essential for respiration and energy production in living organisms."
        },
        {
            symbol: "C",
            name: "Carbon",
            number: 6,
            mass: "12.01",
            fact: "Carbon is the backbone of organic molecules.",
            question: "Why is carbon called the basis of life?",
            answer: "Because it forms stable bonds and complex structures needed for life."
        },
        {
            symbol: "He",
            name: "Helium",
            number: 2,
            mass: "4.00",
            fact: "Helium is lighter than air and used in balloons.",
            question: "What makes helium ideal for inflating balloons?",
            answer: "Its low density and non-reactivity make it ideal."
        }
        
    ];

    function getRandomElement() {
        const index = Math.floor(Math.random() * elements.length);
        return elements[index];
    }

    function loadElement() {
        const el = getRandomElement();
        document.getElementById("elementSymbol").textContent = el.symbol;
        document.getElementById("elementName").textContent = el.name;
        document.getElementById("elementNumber").textContent = el.number;
        document.getElementById("elementMass").textContent = el.mass;
        document.getElementById("elementFact").innerHTML = `<strong>Did you know?</strong><br> ${el.fact}`;
        document.getElementById("elementQuestion").textContent = el.question;
        document.getElementById("elementAnswer").textContent = el.answer;
        document.getElementById("elementAnswer").style.display = "none";
    }

    function revealAnswer() {
        document.getElementById("elementAnswer").style.display = "block";
    }


   const elementsApplications = [
            {
                name: "Hydrogen",
                image: "h.jpg",
                use: "Used as a clean fuel in fuel cells and rocket propulsion."
            },
            {
                name: "Carbon",
                image: "carbon.jpeg",
                use: "Forms the backbone of organic molecules used in plastics and pharmaceuticals."
            },
            {
                name: "Oxygen",
                image: "oxygen.jpeg",
                use: "Essential for respiration and medical oxygen supplies."
            },
            {
                name: "Iron",
                image: "iron.jpg",
                use: "Key material for construction, transportation, and manufacturing industries."
            },
            {
                name: "Copper",
                image: "copper.jpg",
                use: "Used in electrical wiring and electronics due to its high conductivity."
            },
            {
                name: "Silicon",
                image: "silicon.jpg",
                use: "Essential for semiconductors, solar panels, and computer chips."
            },
            {
                name: "Gold",
                image: "gold.jpg",
                use: "Used in jewelry, electronics, and dental treatments."
            },
            {
                name: "Aluminum",
                image: "Aluminium.jpg",
                use: "Lightweight metal used in packaging, construction, and aerospace."
            },
            {
                name: "Nitrogen",
                image: "nitrogen.jpg",
                use: "Used in fertilizers and preserving packaged foods."
            },
            {
                name: "Calcium",
                image: "calcium.jpg",
                use: "Essential for bone health and used in cement and construction."
            },
            {
                name: "Uranium",
                image: "uranium.jpg",
                use: "Used as fuel in nuclear power plants to generate electricity."
            },
            {
                name: "Neon",
                image: "neon.jpg",
                use: "Used in neon signs and high-voltage indicators."
            }
        ];

        function loadCards() {
            const container = document.getElementById('cardsContainer');
            elementsApplications.forEach(element => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${element.image}" alt="${element.name}">
                    <div class="card-content">
                        <h3>${element.name}</h3>
                        <p>${element.use}</p>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        
    window.onload = function() {
        loadElement();
        loadCards();
    }; 