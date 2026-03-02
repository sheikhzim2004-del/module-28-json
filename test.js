

const data = async ()=> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  const json = await res.json();
  console.log(json)   
  
  console.log('Hellow World')
  console.log(true)
}
data()
//browser muloto j data load hote kom time lagbe sheta age run kore so amra jodi chai j dharabahik vabe run korte tokhon akta function declar korte hobe and paramiter er age ====async=== likhte hobe fetch kea variable e declare kore fetch er age await likhte hobe then dharabahik vabe data run hobe jvabe ami set korbo.