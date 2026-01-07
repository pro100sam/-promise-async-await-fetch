let btn = document.querySelector('.btn');

btn.addEventListener('click', async () => {
  let input = document.querySelector('.input');
  let error = document.querySelector('.error');
  let main = document.querySelector('main');
  try {
    let response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${input.value}`
    );
    if (response.status === 404 || input.value === '')
      throw new Error('Ошибка загрузки покемона');
    if (!response.ok) throw new Error('Непредвиденная ошибка');
    let json = await response.json();
    error.style.display = 'none';
    let typesAr = [];
    for (let prop of json.types) {
      typesAr.push(prop.type.name);
    }

    main.style.display = 'block';
    main.innerHTML = `
    <h3>${json.name}</h3>
    <img src="${json.sprites.back_default}" alt="${json.name}">
        <h4>Характеристики</h4>
        <p><b>Вес:</b> ${json.weight / 10} кг</p>
        <p><b>Рост:</b> ${json.height / 10} м</p>
        <p><b>ID:</b> #${json.id}</p>
        <p><b>Типы</b></p>
        <p class="types">${typesAr.join().replaceAll(',', ', ')}</p>
`;
  } catch (err) {
    error.innerHTML = err.message;
    error.style.display = 'block';
    main.style.display = 'none';
  }
});
