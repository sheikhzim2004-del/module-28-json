const loadAlbums = ()=>{
    const url = 'https://jsonplaceholder.typicode.com/posts';

    fetch(url)
    .then(response => response.json())
    .then(data => {
        displayAlbums(data)
    })
}


const displayAlbums = (albums)=>{
    //1. get the div  blank the innerHTML
    const cardConteiner = document.getElementById('card-container');
    // console.log(cardConteiner);
    cardConteiner.innerHTML = ''; 


    albums.forEach(element => {
        //creat a div
        const card = document.createElement('div');
        card.innerHTML =`
        <div class="card">
            <h1>${element.title}</h1>
            <p>${element.body}</p>
        </div>
        
        `

        //appent 
        cardConteiner.appendChild(card);
    });
}