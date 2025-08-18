const content = document.getElementById('detail');
let id = Number(window.location.hash.replace("#", ""));

async function getCharacterDetail() {
  if (!id) {
    content.innerHTML = "<p>ID do personagem não informado.</p>";
    return;
  }
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const character = await response.json();

  content.innerHTML = `
    <h2>${character.name}</h2>
    <img src="${character.image}" alt="${character.name}" />
    <ul>
      <li><strong>Espécie:</strong> ${character.species}</li>
      <li><strong>Gênero:</strong> ${character.gender}</li>
      <li><strong>Mundo/Dimensão:</strong> ${character.location.name}</li>
      <li><strong>Status:</strong> ${character.status}</li>
    </ul>
    <a href="index.html">Voltar para a lista</a>
  `;
}

getCharacterDetail();