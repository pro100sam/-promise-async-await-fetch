async function allSettled(promises) {
  let result = [];

  while (promises.length > 0) {
    try {
      let promise = await Promise.race(promises);
      result.push({ status: 'fulfilled', value: promise });
    } catch (err) {
      result.push({ status: 'rejected', reason: err });
    } finally {
      promises.shift();
    }
  }
  return result;
}

allSettled([11, 2, 3, Promise.reject('error'), 6]).then((result) =>
  console.log(result)
);
