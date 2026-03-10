const loadLesson = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(data => displayLesson(data.data))
}
const loadLessonWords = (id) => {
    loadSpinner(true)
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then(res => res.json())
    .then(data => {
        const specificBtn = document.getElementById(`btn-${id}`)
        removeActive()
        specificBtn.classList.add('active')
        displayLessonWords(data.data)
    })
}
const loadWordDetails = (id) => {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
    .then(res => res.json())
    .then(data => {
        console.log(data.data);
        const item = data.data;
        const modalContent = document.getElementById('modal-content')
        modalContent.innerHTML=`
        <section class="space-y-3 p-3">
            <h3 class="text-3xl font-bold">Eager (     :ইগার)</h3>
            <div>
                <h4 class="text-2xl font-semibold">Meaning</h4>
                <p>আগ্রহী</p>
            </div>
            <div>
                <h4 class="text-2xl font-semibold">Example</h4>
                <p>The kids were eager to open their gifts.</p>
            </div>
            <div>
                <h4 class="text-2xl font-semibold">সমার্থক শব্দ গুলো</h4>
                <div>
                    ${getSynonym(data.data.synonyms)}
                </div>
            </div>
        </section>
        `
        document.getElementById('my_modal_5').showModal()
    })
}

const displayLessonWords = (data) => {
    const lessonWords = document.getElementById('lesson-words');
    lessonWords.innerHTML="";
    if(data.length == 0){
        lessonWords.innerHTML=`
            <div class="bg-slate-200 text-center col-span-full py-8">
                <h4 class="text-md font-semibold text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h4>
                <p class="text-3xl font-bold">নেক্সট Lesson এ যান</p>
            </div>
        `;
    }
    for(const element of data){
        const div= document.createElement('div');
        div.innerHTML = `
            <div class="text-center space-y-2 bg-white p-3 rounded-lg">
                <h3 class="font-bold text-2xl">${element.word}</h3>
                <p class="font-semibold">Meaning /Pronunciation</p>
                <p class="font-bold text-xl">"${element.meaning} / ${element.pronunciation}"</p>
                <div class="flex justify-between">
                    <span onclick="loadWordDetails(${element.id})" class="bg-sky-200 rounded-md p-2"><i class="fa-solid  fa-circle-info"></i></span>
                    <span class="bg-sky-200 p-2 rounded-md"><i class="fa-solid fa-volume-high"></i></span>
                </div>
            </div>
        `
        lessonWords.append(div);
    }
    loadSpinner(false)
    
}
const displayLesson = (data) => {
    const lessonCategory = document.getElementById('lesson-container');
    lessonCategory.innerHTML= "";
    for(const item of data){
        const lessonDiv = document.createElement('div')
        lessonDiv.innerHTML = `
        <button id="btn-${item.level_no}" onclick="loadLessonWords(${item.level_no})" class="btn buttons btn-outline btn-primary">Lesson-${item.level_no}</button>
        `
        lessonCategory.append(lessonDiv)
    }
}
document.getElementById('btn-search').addEventListener('click', () => {
    const input = document.getElementById('input-search');
    inputValue = input.value.trim().toLowerCase();
    removeActive()
    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res=> res.json())
    .then(data=> {
        const allWords = data.data;
        const result = allWords.filter(item => item.word.toLowerCase().includes(inputValue))
        displayLessonWords(result);
    })
})
loadLesson()