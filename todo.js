const loadData = () => {
    const url = 'https://jsonplaceholder.typicode.com/todos';

    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayTodo(data)
        })
}



// {
// "userId": 1,
// "id": 2,
// "title": "quis ut nam facilis et officia qui",
// "completed": false
// },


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
    });
}
