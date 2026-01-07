async function getPostsWithComments(n) {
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
  }
  return postsJson;
}

getPostsWithComments(10).then(console.log);
