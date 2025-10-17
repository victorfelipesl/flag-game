// Mapeamento completo de países para português
const manualPTNames = {
  "Afghanistan": "Afeganistão",
  "Albania": "Albânia",
  "Algeria": "Argélia",
  "Andorra": "Andorra",
  "Angola": "Angola",
  "Antigua and Barbuda": "Antígua e Barbuda",
  "Argentina": "Argentina",
  "Armenia": "Armênia",
  "Australia": "Austrália",
  "Austria": "Áustria",
  "Azerbaijan": "Azerbaijão",
  "Bahamas": "Bahamas",
  "Bahrain": "Bahrein",
  "Bangladesh": "Bangladesh",
  "Barbados": "Barbados",
  "Belarus": "Bielorrússia",
  "Belgium": "Bélgica",
  "Belize": "Belize",
  "Benin": "Benin",
  "Bhutan": "Butão",
  "Bolivia": "Bolívia",
  "Bosnia and Herzegovina": "Bósnia e Herzegovina",
  "Botswana": "Botsuana",
  "Brazil": "Brasil",
  "Brunei Darussalam": "Brunei",
  "Bulgaria": "Bulgária",
  "Burkina Faso": "Burquina Faso",
  "Burundi": "Burundi",
  "Cabo Verde": "Cabo Verde",
  "Cambodia": "Camboja",
  "Cameroon": "Camarões",
  "Canada": "Canadá",
  "Central African Republic": "República Centro-Africana",
  "Chad": "Chade",
  "Chile": "Chile",
  "China": "China",
  "Colombia": "Colômbia",
  "Comoros": "Comores",
  "Congo (Congo-Brazzaville)": "Congo",
  "Congo (Democratic Republic of the Congo)": "República Democrática do Congo",
  "Costa Rica": "Costa Rica",
  "Croatia": "Croácia",
  "Cuba": "Cuba",
  "Cyprus": "Chipre",
  "Czech Republic": "República Tcheca",
  "Denmark": "Dinamarca",
  "Djibouti": "Djibuti",
  "Dominica": "Dominica",
  "Dominican Republic": "República Dominicana",
  "Ecuador": "Equador",
  "Egypt": "Egito",
  "El Salvador": "El Salvador",
  "Equatorial Guinea": "Guiné Equatorial",
  "Eritrea": "Eritreia",
  "Estonia": "Estônia",
  "Eswatini": "Essuatíni",
  "Ethiopia": "Etiópia",
  "Fiji": "Fiji",
  "Finland": "Finlândia",
  "France": "França",
  "Gabon": "Gabão",
  "Gambia": "Gâmbia",
  "Georgia": "Geórgia",
  "Germany": "Alemanha",
  "Ghana": "Gana",
  "Greece": "Grécia",
  "Grenada": "Granada",
  "Guatemala": "Guatemala",
  "Guinea": "Guiné",
  "Guinea-Bissau": "Guiné-Bissau",
  "Guyana": "Guiana",
  "Haiti": "Haiti",
  "Honduras": "Honduras",
  "Hungary": "Hungria",
  "Iceland": "Islândia",
  "India": "Índia",
  "Indonesia": "Indonésia",
  "Iran": "Irã",
  "Iraq": "Iraque",
  "Ireland": "Irlanda",
  "Israel": "Israel",
  "Italy": "Itália",
  "Jamaica": "Jamaica",
  "Japan": "Japão",
  "Jordan": "Jordânia",
  "Kazakhstan": "Cazaquistão",
  "Kenya": "Quênia",
  "Kiribati": "Kiribati",
  "Korea (North)": "Coreia do Norte",
  "Korea (South)": "Coreia do Sul",
  "Kuwait": "Kuwait",
  "Kyrgyzstan": "Quirguistão",
  "Laos": "Laos",
  "Latvia": "Letônia",
  "Lebanon": "Líbano",
  "Lesotho": "Lesoto",
  "Liberia": "Libéria",
  "Libya": "Líbia",
  "Liechtenstein": "Liechtenstein",
  "Lithuania": "Lituânia",
  "Luxembourg": "Luxemburgo",
  "Madagascar": "Madagáscar",
  "Malawi": "Malawi",
  "Malaysia": "Malásia",
  "Maldives": "Maldivas",
  "Mali": "Mali",
  "Malta": "Malta",
  "Marshall Islands": "Ilhas Marshall",
  "Mauritania": "Mauritânia",
  "Mauritius": "Maurício",
  "Mexico": "México",
  "Micronesia": "Micronésia",
  "Moldova": "Moldávia",
  "Monaco": "Mônaco",
  "Mongolia": "Mongólia",
  "Montenegro": "Montenegro",
  "Morocco": "Marrocos",
  "Mozambique": "Moçambique",
  "Myanmar": "Mianmar",
  "Namibia": "Namíbia",
  "Nauru": "Nauru",
  "Nepal": "Nepal",
  "Netherlands": "Países Baixos",
  "New Zealand": "Nova Zelândia",
  "Nicaragua": "Nicarágua",
  "Niger": "Níger",
  "Nigeria": "Nigéria",
  "North Macedonia": "Macedônia do Norte",
  "Norway": "Noruega",
  "Oman": "Omã",
  "Pakistan": "Paquistão",
  "Palau": "Palau",
  "Panama": "Panamá",
  "Papua New Guinea": "Papua Nova Guiné",
  "Paraguay": "Paraguai",
  "Peru": "Peru",
  "Philippines": "Filipinas",
  "Poland": "Polônia",
  "Portugal": "Portugal",
  "Qatar": "Catar",
  "Romania": "Romênia",
  "Russia": "Rússia",
  "Rwanda": "Ruanda",
  "Saint Kitts and Nevis": "São Cristóvão e Névis",
  "Saint Lucia": "Santa Lúcia",
  "Saint Vincent and the Grenadines": "São Vicente e Granadinas",
  "Samoa": "Samoa",
  "San Marino": "San Marino",
  "Sao Tome and Principe": "São Tomé e Príncipe",
  "Saudi Arabia": "Arábia Saudita",
  "Senegal": "Senegal",
  "Serbia": "Sérvia",
  "Seychelles": "Seicheles",
  "Sierra Leone": "Serra Leoa",
  "Singapore": "Singapura",
  "Slovakia": "Eslováquia",
  "Slovenia": "Eslovênia",
  "Solomon Islands": "Ilhas Salomão",
  "Somalia": "Somália",
  "South Africa": "África do Sul",
  "South Sudan": "Sudão do Sul",
  "Spain": "Espanha",
  "Sri Lanka": "Sri Lanka",
  "Sudan": "Sudão",
  "Suriname": "Suriname",
  "Sweden": "Suécia",
  "Switzerland": "Suíça",
  "Syria": "Síria",
  "Taiwan": "Taiwan",
  "Tajikistan": "Tajiquistão",
  "Tanzania": "Tanzânia",
  "Thailand": "Tailândia",
  "Timor-Leste": "Timor-Leste",
  "Togo": "Togo",
  "Tonga": "Tonga",
  "Trinidad and Tobago": "Trinidad e Tobago",
  "Tunisia": "Tunísia",
  "Turkey": "Turquia",
  "Turkmenistan": "Turcomenistão",
  "Tuvalu": "Tuvalu",
  "Uganda": "Uganda",
  "Ukraine": "Ucrânia",
  "United Arab Emirates": "Emirados Árabes Unidos",
  "United Kingdom": "Reino Unido",
  "United States": "Estados Unidos",
  "Uruguay": "Uruguai",
  "Uzbekistan": "Uzbequistão",
  "Vanuatu": "Vanuatu",
  "Vatican City": "Vaticano",
  "Venezuela": "Venezuela",
  "Vietnam": "Vietnã",
  "Yemen": "Iémen",
  "Zambia": "Zâmbia",
  "Zimbabwe": "Zimbábue"
};

const app = Vue.createApp({
  data() {
    return {
      countries: [],
      currentIndex: 0,
      currentCountry: null,
      guess: '',
      isWrong: false,
      finished: false,
      language: 'pt',
      translations: {
        pt: {
          title: 'Jogo das Bandeiras',
          placeholder: 'Digite o nome do país...',
          skip: 'Pular',
          finished: 'Fim do jogo! Você concluiu todas as bandeiras!'
        },
        en: {
          title: 'Flag Quiz Game',
          placeholder: 'Type the country name...',
          skip: 'Skip',
          finished: 'Game over! You guessed all the flags!'
        }
      }
    };
  },
  computed: {
    texts() {
      return this.translations[this.language];
    }
  },
  async created() {
    try {
      const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags');
      const data = await response.json();
      this.countries = this.shuffleArray(data);
      this.setNextCountry();
    } catch (e) {
      console.error('Erro ao buscar países:', e);
    }
  },
  methods: {
    shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    },
    setNextCountry() {
      if (this.currentIndex >= this.countries.length) {
        this.finished = true;
        this.currentCountry = null;
        return;
      }
      this.currentCountry = this.countries[this.currentIndex];
      this.currentIndex++;
      this.guess = '';
      this.isWrong = false;
    },
    skipCountry() {
      if (this.currentCountry) this.countries.push(this.currentCountry);
      this.setNextCountry();
    },
    normalizeString(str) {
      return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }
  },
  watch: {
  guess(newVal) {
    if (this.finished || !this.currentCountry) return;

    const input = this.normalizeString(newVal);

    // todos os nomes possíveis
    const possibleNames = [
      this.currentCountry.name.common,
      this.currentCountry.name.official,
      this.currentCountry.translations?.en?.common,
      this.currentCountry.translations?.pt?.common,
      manualPTNames[this.currentCountry.name.common]
    ]
    .filter(Boolean)
    .map(n => this.normalizeString(n));

    if (possibleNames.includes(input)) {
      this.setNextCountry();
    } else {
      this.isWrong = input !== '';
    }
  }
}
});

app.mount('#app');
