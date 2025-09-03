export const getDogImage = async () => {
  return fetch(`https://dog.ceo/api/breeds/image/random`, {
    method: 'GET',
  }).then(x => {
      return x.json();
    });
}

