import { getAll ,getById,create,reset,update,remove} from "./services/serieService.js"
import { afichier } from "./ui/cards.js"
import { makefilter,filter } from "./ui/filters.js"
import { add } from "./ui/form.js"
import { toggle } from "./data/store.js"


const searche=document.querySelector("#lookup")
const genre=document.querySelector("#filtre")
const language=document.querySelector("#language")
const submit=document.querySelector("#submit")
const form2=document.querySelector("#form2")
const empty=document.querySelector("#empty")







async function init() { 
    empty.hidden=false
    
    const data=await filter(getAll,searche.value)
    empty.hidden=true
    empty.textContent="no result was found !"
    afichier(data,show,empty)
    makefilter(await getAll(),filtre,language)
    genre.addEventListener("change",async ()=>{
        const dataFiltered=await filter(getAll,searche.value,genre.value,language.value)
        afichier(dataFiltered,show,empty)
        localStorage.setItem("filtre",genre.value)
        localStorage.setItem("language",language.value)
    })
    language.addEventListener("change",async ()=>{
        const dataFiltered=await filter(getAll,searche.value,genre.value,language.value)
        afichier(dataFiltered,show,empty)
        localStorage.setItem("filtre",genre.value)
        localStorage.setItem("language",language.value)
    })
    searche.addEventListener("input",async ()=>{
        const dataFiltered=await filter(getAll,searche.value,genre.value,language.value)
        afichier(dataFiltered,show,empty)
        localStorage.setItem("filtre",genre.value)
        localStorage.setItem("language",language.value)
    })
    submit.addEventListener("click", (e)=>{
        if(!toggle.on){
            add(e,searche.value,genre.value,language.value)
        }
    })
    form2.addEventListener("reset", ()=>{
        setTimeout(async()=>{
            const dataFiltered=await filter(getAll,searche.value,genre.value,language.value)
        afichier(dataFiltered,show,empty)
        localStorage.setItem("filtre",genre.value)
        localStorage.setItem("language",language.value)
        },0)
    })

    
}
init()
