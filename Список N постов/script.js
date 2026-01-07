async function getPosts(n) {
  let response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/1/posts`
  );
  let json = await response.json();

  return json.slice(0, n);
}

getPosts(10).then(console.log);
