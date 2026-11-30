const input=document.getElementById("input");
const search=document.getElementById("search");
const random=document.getElementById("random");
const display=document.getElementById("display");

//listing few words for the random button

const words= ["ephemeral", "pragmatic", "resilient", "candid", "eloquent","tenacious", "vivid", "lucid", "ennui", "vindicate", "conundrum","articulate", "bolster", "intricate", "tangible", "astute", "foster", "delineate", "prudent", "exacerbate" ]

// for fetching definitions from the API

async function definition(word) {



    display.textContent="Loading...";
    const response=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word);
    const data= await response.json();

    if (data.title === "No Definitions Found"){

        display.textContent="Word not found!";
        return;


    }

    const definition = data[0].meanings[0].definitions[0].definition;
    display.textContent=word + ": " + definition;
}

search.addEventListener("click", function(){

    const typedWord=input.value.trim()
    if (typedWord !== ""){
        definition(typedWord);    }

});

// make the random button working

random.addEventListener("click", function(){


    const random= Math.floor(Math.random()*words.length);
    const selectedWord = words[random];
    input.value=selectedWord;
    definition(selectedWord);

});

input.addEventListener("keydown",function(event){


    if (    event.key=="Enter"){


            search.click();
    }
});