function showRandomJoke() {
  let setup = document.querySelector('.setup');
  let punchline = document.querySelector('.punchline');
  let back = document.querySelector('.back');
  let forward = document.querySelector('.forward');
  let JokesCount = document.querySelector('.count');
  let firstCount = 1;
  let lastCount = 1;
  let jsonStorage = [];
  let check;

  async function render() {
    if (check) {
      setup.innerHTML = jsonStorage[firstCount - 1].setup;
      punchline.innerHTML = jsonStorage[firstCount - 1].punchline;
    } else {
      let response = await fetch(
        'https://official-joke-api.appspot.com/jokes/random'
      );
      let json = await response.json();

      setup.innerHTML = json.setup;
      punchline.innerHTML = json.punchline;

      jsonStorage.push(json);
    }
    check = false;
    JokesCount.innerHTML = `Шутка ${firstCount} из ${lastCount}`;
  }
  render();

  back.addEventListener('click', () => {
    if (firstCount === 1) return;
    firstCount--;
    check = true;
    render();
  });

  forward.addEventListener('click', () => {
    lastCount++;
    firstCount = lastCount;
    render();
  });
}
showRandomJoke();
