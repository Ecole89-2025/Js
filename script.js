let users = [
    {
        nom: "bonenfant",
        age: 50,
        email: "gibo@fake.com",
        password: "hgfgdfgdgfhgkhffdghgghfd",
    },
    {
        nom: "dupont",
        age: 34,
        email: "dupont@fake.com",
        password: "hgfgdfgdgfhgkhffdghgghfd",
        genre: "femme"
    },
    {
        nom: "gérard",
        age: 34,
        email: "dupont@fake.com",
        password: "hgfgdfgdgfhgkhffdghgghfd",
        genre: "homme"
    },
    {
        nom: "michel",
        age: 34,
        email: "dupont@fake.com",
        password: "hgfgdfgdgfhgkhffdghgghfd",
        genre: "homme"
    },
    {
        nom: "justine",
        age: 34,
        email: "dupont@fake.com",
        password: "hgfgdfgdgfhgkhffdghgghfd",
        genre: "femme"
    }
]

function afficher(users){
    if(users.genre == "homme"){
        console.log("je m'appelle M. " + users.nom + ",j'ai " + users.age + " ans. Mon email est " +users.email)
}else if (users.genre == "femme"){
        console.log("je m'appelle Mme. " + users.nom + ",j'ai " + users.age + " ans. Mon email est " +users.email)
    }else{
        console.log("Pas de genre spécifié")
    }
}


//on utilise la fonction sur chaque utilisateur

for(let i=0; i<users.length; i++){
    console.log(users[i].nom)
    let userButton = document.createElement("button")
    userButton.innerText=`user ${i}`
    console.log(userButton)
    document.body.appendChild(userButton)
}

//todo créer balise ici
let h1Element = document.createElement("h1")

//todo lui associer un contenu
h1Element.innerText = "Ceci est un titre"
console.log(h1Element)
h1Element.style.color = "red"
//todo insérer cette balise dans le body
document.body.appendChild(h1Element)

let ulElement = `
    <ul>
        <li>rouge</li>
        <li>bleu</li>
        <li>vert</li>
        <li>jaune</li>
    </ul>
`
document.body.innerHTML += ulElement