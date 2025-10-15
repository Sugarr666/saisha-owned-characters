const imgElement = document.querySelector("img");
const nameElement = document.querySelector("h3");
const mbtiElement = document.querySelector("h6");
const descriptionElement = document.querySelector("p");
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("rigth");


const characters = {
    sebastian:{
        name : "Sebastian",
        mbti : "ISTP",
        description:"This character (Sebastian - from Stardew Valley) is owned by Saisha Helen Alincastre Tarazona.\nNo duplication, imitation, or emotional usage is permitted without her consent. This certificate remains valid indefinitely.",
        photoUrl:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstardewvalleywiki.com%2Fmediawiki%2Fimages%2F4%2F42%2FSebastian_Winter_00.png&f=1&nofb=1&ipt=d7eff2aca04c5dc67d675eb2766fbeb7fd0b63b8c3e6335f53e74d91424cefe4"
    },
    kinich:{
        name : "Kinich",
        mbti : "ISTP",
        description:"This character (Kinich - from Genshin Impact) is owned by Saisha Helen Alincastre Tarazona.\nNo duplication, imitation, or emotional usage is permitted without her consent. This certificate remains valid indefinitely.",
        photoUrl:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F3b%2F73%2F03%2F3b7303fda725d853656d2524f9dc634b.jpg&f=1&nofb=1&ipt=30f372a4bffcd1523fb444a59ec72ada82756b1ceccd174829457f3333ec046a"
    },
    rudy:{
        name : `Rudolph "Rudy" Connors`,
        mbti : "INTJ",
        description:"This character (Robot/Rudolph Conners/Rudy - from Invincible) is owned by Saisha Helen Alincastre Tarazona.\nNo duplication, imitation, or emotional usage is permitted without her consent. \nThis certificate remains valid indefinitely. ",
        photoUrl:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.tvmaze.com%2Fuploads%2Fimages%2Fmedium_portrait%2F316%2F791579.jpg&f=1&nofb=1&ipt=76007bc3f3a7d465a18ecf1f2e8261f5ef0611cb981c18be5fb2095308963099"
    },
    chester:{
        name : "Chester",
        mbti : "ENTP",
        description:"This character (Chester - from Brawl Stars) is owned by Saisha Helen Alincastre Tarazona.\nNo duplication, imitation, or emotional usage is permitted without her consent.\nThis certificate remains valid indefinitely.",
        photoUrl:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F474x%2F73%2F29%2Fe7%2F7329e7be19f9ea337f2b8e3ab7a8d23d.jpg%3Fnii%3Dt&f=1&nofb=1&ipt=8c733da26be875d6ea753b945e5a9cf3c6701896d67c1320260fd1b6e5457faa"
    },
    
        varian:{
        name : "Varian",
        mbti : "INTP",
        description:"This character (Varian - from Tangled) is owned by Saisha Helen Alincastre Tarazona.\nNo duplication, imitation, or emotional usage is permitted without her consent.\nThis certificate remains valid indefinitely.",
        photoUrl:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2Fda%2F79%2Ff2%2Fda79f254e32f54e567bea740886bd6e7.jpg&f=1&nofb=1&ipt=cd701d8bf7c2ac38525cb4f96d58c769ee65350e2f280b25e6efce53209ed7fb"
    },

        cody:{
        name : "Cody",
        mbti : "ENFP",
        description:"This character (Cody Emmett Jameson Anderson - from Total Drama) is owned by Saisha Helen Alincastre Tarazona.\nNo duplication, imitation, or emotional usage is permitted without her consent.\nThis certificate remains valid indefinitely.",
        photoUrl:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2Fc2%2Fdf%2Fb2%2Fc2dfb24af54d1b0c3ef22e91d908d4d8.jpg&f=1&nofb=1&ipt=908644863489b85231aa0198f3cd2cabbf7ead99bd96d1be4d9cbe2a8e1f80a5"
    },
}

let currentIndex = 0;
const keys = Object.keys(characters);

const changeInfo = (name, mbti, description, photo) => {
    nameElement.innerText = name;
    mbtiElement.innerText = mbti;
    descriptionElement.innerText = description;
    imgElement.src = photo;
};

const updateCharacter = () => {
    const char = characters[keys[currentIndex]];
    changeInfo(char.name, char.mbti, char.description, char.photoUrl);
};

leftBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + keys.length) % keys.length;
    updateCharacter();
});

rightBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % keys.length;
    updateCharacter();
});
updateCharacter();
