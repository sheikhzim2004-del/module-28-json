// //fetch() methot

// const loadData = () =>{
//     fetch('https://jsonplaceholder.typicode.com/todos/1')  //promise of response
//     .then(response => response.json()) //promise of json data 
//     .then(json => console.log(json)); //and then set a variable and console
// }



// //access fetch() methot and url object
// const loadPost = ()=>{
//     const url = 'https://jsonplaceholder.typicode.com/posts';
//     fetch(url)
//     .then(res => res.json())
//     .then(jsonPost => {
//         // console.log(jsonPost);
//         displayPost(jsonPost)
//     })
// }


// const displayPost = (posts)=>{
//     posts.forEach(post => {
//         // console.log(post)
//     });
// }