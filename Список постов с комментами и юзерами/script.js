async function getFullPosts(n) {
  let usersResponse = await fetch(
    `https://jsonplaceholder.typicode.com/todos/1/users`
  );
  let usersJson = await usersResponse.json();

  let commentsResponse = await fetch(
    `https://jsonplaceholder.typicode.com/todos/1/comments`
  );
  let commentsJson = await commentsResponse.json();

  let postsResponse = await fetch(
    `https://jsonplaceholder.typicode.com/todos/1/posts`
  );
  let postsJson = await postsResponse.json();
  postsJson = postsJson.slice(0, n);
  for (let i = 0; i < n; i++) {
    postsJson[i].comments = [commentsJson.filter((el) => el.postId === i + 1)];
    postsJson[i].user = usersJson.filter((el) => el.id === postsJson[i].userId);
  }
  return postsJson;
}

getFullPosts(15).then(console.log);
