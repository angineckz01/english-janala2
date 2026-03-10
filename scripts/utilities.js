const removeActive= () => {
    const buttons = document.querySelectorAll('.buttons')
    buttons.forEach(btn => btn.classList.remove('active'));
}
const loadSpinner = (spin) => {
    if(spin == true){
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('lesson-words').classList.add('hidden')
    }else{
        document.getElementById('lesson-words').classList.remove('hidden')
        document.getElementById('spinner').classList.add('hidden')
    }
}
const getSynonym = (arr) => {
    const output = arr.map(element => `<button class="btn">${element}</button>`)
    return (output.join(" "))
}