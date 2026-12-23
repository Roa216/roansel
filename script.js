index.html
const defaultCharacters = [
  { id: 1, name: "Valentina", style: "Elegante", hair: "Largo", hairColor: "Castaño", eyes: "Marrón" },
  { id: 2, name: "Alexander", style: "Urbano", hair: "Corto", hairColor: "Negro", eyes: "Azul" },
  { id: 3, name: "Isabella", style: "Creativo", hair: "Rizado", hairColor: "Rojo", eyes: "Verde" },
  { id: 4, name: "Sebastián", style: "Deportivo", hair: "Moderno", hairColor: "Negro", eyes: "Marrón" },
  { id: 5, name: "Victoria", style: "De gala", hair: "Largo", hairColor: "Rubio", eyes: "Gris" }
];

const products = [
  { id: 1, name: "Vestido elegante", icon: "👗", price: 100 },
  { id: 2, name: "Zapatos de gala", icon: "👠", price: 80 },
  { id: 3, name: "Chaqueta moderna", icon: "🧥", price: 120 },
  { id: 4, name: "Corona dorada", icon: "👑", price: 150 },
  { id: 5, name: "Gafas de moda", icon: "🕶️", price: 60 },
  { id: 6, name: "Bolso de lujo", icon: "👜", price: 90 }
];

const saved = JSON.parse(localStorage.getItem("fashionArenaSave") || "null");

let characters = saved?.characters || defaultCharacters.map(c => ({...c}));
let selectedId = saved?.selectedId || 1;
let coins = saved?.coins ?? 500;
let points = saved?.points ?? 0;
let wins = saved?.wins ?? 0;
let contests = saved?.contests ?? 0;
let ownedItems = saved?.ownedItems || [];

let selectedCharacter = () =>
  characters.find(c => c.id === selectedId) || characters[0];

function saveGame() {
  localStorage.setItem("fashionArenaSave", JSON.stringify({
    characters,
    selectedId,
    coins,
    points,
    wins,
    contests,
    ownedItems
  }));
}

function rankName() {
  if (points >= 2000) return "Leyenda";
  if (points >= 1200) return "Maestro";
  if (points >= 700) return "Diamante";
  if (points >= 400) return "Platino";
  if (points >= 200) return "Oro";
  if (points >= 75) return "Plata";
  return "Bronce";
}

function updateDashboard() {
  const rank = rankName();

  document.getElementById("coins").textContent = coins;
  document.getElementById("playerRank").textContent = rank;
  document.getElementById("homeRank").textContent = rank;
  document.getElementById("wins").textContent = wins;
  document.getElementById("points").textContent = points;
  document.getElementById("characterCount").textContent = characters.length;

  document.getElementById("profileRank").textContent = "Rango: " + rank;
  document.getElementById("profileWins").textContent = wins;
  document.getElementById("profilePoints").textContent = points;
  document.getElementById("profileContests").textContent = contests;

  saveGame();
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.remove("active");
  });

  document.getElementById(pageId)?.classList.add("active");

  document.querySelector(
    `.nav-btn[data-page="${pageId}"]`
  )?.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

function renderCharacters() {
  const container = document.getElementById("characterList");
  container.innerHTML = "";

  characters.forEach(character => {
    const card = document.createElement("article");
    card.className = "character-card" +
      (character.id === selectedId ? " selected" : "");

    const avatar = document.createElement("div");
    avatar.className = "character-avatar";
    avatar.textContent = "🧑‍🎤";

    const name = document.createElement("h3");
    name.textContent = character.name;

    const style = document.createElement("p");
    style.textContent = character.style;

    const button = document.createElement("button");
    button.textContent =
      character.id === selectedId ? "Seleccionado" : "Elegir";

    button.addEventListener("click", () => {
      selectedId = character.id;
      loadEditor();
      renderCharacters();
      saveGame();
    });

    card.append(avatar, name, style, button);
    container.appendChild(card);
  });
}

function loadEditor() {
  const character = selectedCharacter();
  if (!character) return;

  document.getElementById("selectedName").textContent = character.name;
  document.getElementById("characterName").value = character.name;
  document.getElementById("hairStyle").value = character.hair;
  document.getElementById("hairColor").value = character.hairColor;
  document.getElementById("eyeColor").value = character.eyes;
  document.getElementById("outfit").value = character.style;
}

document.getElementById("saveCharacter").addEventListener("click", () => {
  const character = selectedCharacter();

  character.name =
    document.getElementById("characterName").value.trim() ||
    character.name;

  character.hair = document.getElementById("hairStyle").value;
  character.hairColor = document.getElementById("hairColor").value;
  character.eyes = document.getElementById("eyeColor").value;
  character.style = document.getElementById("outfit").value;

  renderCharacters();
  loadEditor();
  updateDashboard();

  alert("¡Personaje actualizado correctamente!");
});

document.getElementById("addCharacter").addEventListener("click", () => {
  if (characters.length >= 20) {
    alert("Has alcanzado el límite de 20 personajes en esta demostración.");
    return;
  }

  const newCharacter = {
    id: Date.now(),
    name: "Nuevo personaje",
    style: "Elegante",
    hair: "Moderno",
    hairColor: "Negro",
    eyes: "Marrón"
  };

  characters.push(newCharacter);
  selectedId = newCharacter.id;

  renderCharacters();
  loadEditor();
  updateDashboard();
});

document.getElementById("photoUpload").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Selecciona un archivo de imagen válido.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    const preview = document.getElementById("photoPreview");
    preview.src = reader.result;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);
});

function renderWardrobe() {
  const container = document.getElementById("wardrobeItems");
  container.innerHTML = "";

  if (ownedItems.length === 0) {
    container.textContent = "Todavía no tienes artículos comprados.";
    return;
  }

  ownedItems.forEach(id => {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const card = document.createElement("article");
    card.className = "item-card";

    const icon = document.createElement("div");
    icon.className = "item-icon";
    icon.textContent = product.icon;

    const name = document.createElement("h3");
    name.textContent = product.name;

    card.append(icon, name);
    container.appendChild(card);
  });
}

function renderStore() {
  const container = document.getElementById("storeItems");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "item-card";

    const icon = document.createElement("div");
    icon.className = "item-icon";
    icon.textContent = product.icon;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = product.price + " FC";

    const button = document.createElement("button");

    const alreadyOwned = ownedItems.includes(product.id);
    button.textContent = alreadyOwned ? "Adquirido" : "Conseguir";

    button.disabled = alreadyOwned;
    if (alreadyOwned) button.style.opacity = "0.5";

    button.addEventListener("click", () => {
      if (ownedItems.includes(product.id)) return;

      if (coins < product.price) {
        alert("No tienes suficientes Fashion Coins.");
        return;
      }

      coins -= product.price;
      ownedItems.push(product.id);

      renderStore();
      renderWardrobe();
      updateDashboard();

      alert("¡Artículo añadido a tu armario!");
    });

    card.append(icon, name, price, button);
    container.appendChild(card);
  });
}

document.getElementById("enterContest").addEventListener("click", () => {
  const button = document.getElementById("enterContest");
  const result = document.getElementById("contestResult");

  button.disabled = true;
  button.textContent = "Preparando pasarela...";

  setTimeout(() => {
    contests++;

    const position = Math.floor(Math.random() * 50) + 1;
    let reward = 5;
    let earnedPoints = 5;
    let message = "¡Gracias por participar!";

    if (position === 1) {
      reward = 100;
      earnedPoints = 100;
      wins++;
      message = "¡INCREÍBLE! ¡Has ganado la pasarela!";
    } else if (position === 2) {
      reward = 70;
      earnedPoints = 70;
      message = "¡Segundo lugar! ¡Gran presentación!";
    } else if (position === 3) {
      reward = 50;
      earnedPoints = 50;
      message = "¡Tercer lugar! ¡Excelente estilo!";
    } else if (position <= 10) {
      reward = 25;
      earnedPoints = 25;
      message = "¡Entraste en el TOP 10!";
    }

    coins += reward;
    points += earnedPoints;

    result.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = message;

    const placement = document.createElement("p");
    placement.textContent = "Tu posición: " + position + " de 50";

    const prize = document.createElement("p");
    prize.textContent = "Premio: " + reward + " Fashion Coins";

    const disclaimer = document.createElement("p");
    disclaimer.className = "small-text";
    disclaimer.textContent =
      "Resultado generado al azar en esta demostración.";

    result.append(heading, placement, prize, disclaimer);

    button.disabled = false;
    button.textContent = "PARTICIPAR OTRA VEZ";

    updateDashboard();
  }, 1200);
});

renderCharacters();
loadEditor();
renderStore();
renderWardrobe();
updateDashboard();
