function addDish(){
    let name = prompt("Enter dish name")
    let country = prompt("Enter which country the dish is from")
    let details = prompt("Enter dish ingredients")
    // console.log(name+"     "+country)
    fetch('http://localhost:3000/dishes', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({      
      name: name,
      country: country,
      details: details
    }),
  })
    .then((response) => {
      window.location.href = '/dishes';
    })
    .catch((err) => {
      alert('Error adding dish');
    });
}