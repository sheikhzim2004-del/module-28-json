

//data fetch 
const loadData = () => {
    const url = 'https://jsonplaceholder.typicode.com/todos';

    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayTodo(data)
        })
}
const loadAlbums = ()=>{
    const url = 'https://jsonplaceholder.typicode.com/posts';

    fetch(url)
    .then(response => response.json())
    .then(data => {
        displayAlbums(data)
    })
}

//call btn and card item
const albumBtn = document.getElementById('album-btn');
const todoBtn = document.getElementById('todo-btn');


// toggle style for btn info hide and remove
const toggleStyle = (id) =>{

const albumContainer = document.getElementById('card-container');
const todoContainer = document.getElementById('todo-container');

albumContainer.classList.add('hidden');
todoContainer.classList.add('hidden');

const target = document.getElementById(id);
if(target){
    target.classList.remove('hidden')
}
}



//make a function for display todo list
const displayTodo = (todos) => {
    

    //1. get todos container and make sure bland the innerHTML
    const todoContainer = document.getElementById('todo-container');
    todoContainer.innerHTML = '';

    todos.forEach(element => {
        //2. creat a div
    const todoCard = document.createElement('div');

    todoCard.innerHTML = `
        <div class="todo-card">
        <h2 class="id">${element.id}</h2>
        <h1 class="title">${element.title}</h1>
        <h3 class="complete">${element.completed === true ? `<i class="fa-solid fa-square-check"></i> complete`: `<i class="fa-regular fa-square-check"></i> not complete`}</h3>
        </div>
    `

    //3. appanend
    todoContainer.appendChild(todoCard);
    //call toggle
});
toggleStyle('todo-container');
}

//make a function for display album list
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

        //call toggele
    });
    toggleStyle('card-container');
}



