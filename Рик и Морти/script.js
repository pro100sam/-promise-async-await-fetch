let input = document.querySelector('.input');
let buttons = document.querySelector('.buttons');
let back = document.querySelector('.back');
let forward = document.querySelector('.forward');
let images = document.querySelector('.images');
let noResults = document.querySelector('.no-results');
let paginationPage = document.querySelector('.paginationPage');
let loader = document.querySelector('.loader');
let json = document.querySelector('.json');
let currentPage = (firstImg = 1);
let lastImg = (countImgOnePage = 4);
let imgAr = [];

function debounce(func, wait) {
  let cancel = null;
  clearTimeout(cancel);
  cancel = setTimeout(func, wait);
}

function render() {
  json.innerHTML = '';
  back.disabled = false;
  forward.disabled = false;
  images.innerHTML = '';
  loader.style.visibility = 'hidden';
  if (imgAr.length < countImgOnePage) lastImg = imgAr.length;
  for (let i = firstImg - 1; i < lastImg; i++) {
    images.innerHTML += `<img id='${JSON.stringify(
      imgAr[i][0],
      null,
      2
    )}' src='${imgAr[i][1]}' alt ='${imgAr[i][2]}'>`;
  }
  lastImg = firstImg + 3;
  paginationPage.innerHTML = `Страница ${currentPage} из ${maxPage}`;
}

input.addEventListener('input', (event) => {
  images.innerHTML = '';
  currentPage = firstImg = 1;
  lastImg = 4;
  noResults.innerHTML = '';
  loader.style.visibility = 'visible';

  async function fetchCharacter() {
    let response = await fetch(
      `https://rickandmortyapi.com/api/character/?name=${event.target.value}`
    );
    if (response.status === 404 || event.target.value === '')
      throw new Error('Нет результатов');
    if (!response.ok) throw new Error('Ошибка');
    let json = await response.json();

    maxPage = Math.ceil(json.results.length / lastImg);
    imgAr.length = 0;

    for (let i = 0; i < json.results.length; i++) {
      imgAr.push([
        json.results[i],
        json.results[i].image,
        json.results[i].name,
      ]);
    }
    debounce(render, 400);
  }

  fetchCharacter().catch((err) => {
    paginationPage.innerHTML = '';
    back.disabled = true;
    forward.disabled = true;
    noResults.innerHTML = err.message;
    loader.style.visibility = 'hidden';
  });
});

buttons.addEventListener('click', (event) => {
  if (event.target === forward) {
    if (currentPage === maxPage) {
      currentPage = maxPage;
      return;
    }
    currentPage++;
    firstImg = firstImg + 4;
    lastImg = lastImg + 4;
    render();
  } else if (event.target === back) {
    if (currentPage === 1) {
      return;
    }
    currentPage--;
    firstImg = firstImg - 4;
    lastImg = lastImg - 4;
    render();
  }
});

images.addEventListener('click', (event) => {
  json.innerHTML = `<pre>${event.target.id}</pre>`;
});
