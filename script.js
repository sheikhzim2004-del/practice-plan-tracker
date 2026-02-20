let thrivList = [];
let strugglingList = [];


// catch count element
let totalCount = document.getElementById('total-count');
let thrivCount = document.getElementById('thriv-count');
let strugglingCount = document.getElementById('struggling-count');
console.log(totalCount, thrivCount, strugglingCount);


//



const allCard = document.getElementById('all-card');
// calculate totalcount thrivcount and struggling
function calculateCount() {
    totalCount.innerText = allCard.children.length;
    thrivCount.innerText = thrivList.length;
    strugglingCount.innerText = strugglingList.length;
}



// btn gulake dhore fela
const allFilterBtn = document.getElementById('all-filter-btn');
const trhivingFilterBtn = document.getElementById('thriving-filter-btn');
const strugglingFilterBtn = document.getElementById('struggling-filter-btn');
const filteredSection = document.getElementById('filtered-section');


// toggling //alada kore eventlistener na kore machin er moto aktay id use kore kora hoyeche
function toggleStyle(id) {
    allFilterBtn.classList.remove('btn-neutral');
    trhivingFilterBtn.classList.remove('btn-neutral');
    strugglingFilterBtn.classList.remove('btn-neutral');

    allFilterBtn.classList.add('btn-accent');
    trhivingFilterBtn.classList.add('btn-accent');
    strugglingFilterBtn.classList.add('btn-accent');

    const selected = document.getElementById(id);
    selected.classList.add('btn-neutral');

    currentStatus = id;


    // when i click thriving btn
    if (id === 'thriving-filter-btn') {
        allCard.classList.add('hidden');
        filteredSection.classList.remove('hidden');
    } else if (id === 'all-filter-btn') {
        allCard.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    }else if (id === 'struggling-filter-btn') {// when i click strugle btn
        allCard.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderstrugling()
    } else if (id === 'all-filter-btn') {
        allCard.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    }
}



// main section kea dhorlam
const mainContainer = document.querySelector('main');
console.log('main container', mainContainer);

mainContainer.addEventListener('click', function (even) {

    if (even.target.classList.contains('thrivling-btn')) {
        const parentNode = even.target.parentNode.parentNode;

        const plantName = parentNode.querySelector('.plant-name').innerText;
        const latin = parentNode.querySelector('.latin').innerText;
        const bright = parentNode.querySelector('.bright').innerText;
        const week = parentNode.querySelector('.week').innerText;
        const condition = parentNode.querySelector('.condition').innerText;
        const notes = parentNode.querySelector('.notes').innerText;

        parentNode.querySelector('.condition').innerText = 'Thriv'

        const cardInfo = {
            plantName,
            latin,
            bright,
            week,
            condition: 'Thriv',
            notes
        }


        const planexit = thrivList.find(item => item.plantName == cardInfo.plantName);


        if (!planexit) {
            thrivList.push(cardInfo);
        }
        // thrivList = thrivList.filter(item=> item.plantName != cardInfo.plantName)
        
        

        calculateCount(); //call the function
        renderThriving()

    }else if (even.target.classList.contains('struggling-btn')) {
        const parentNode = even.target.parentNode.parentNode;

        const plantName = parentNode.querySelector('.plant-name').innerText;
        const latin = parentNode.querySelector('.latin').innerText;
        const bright = parentNode.querySelector('.bright').innerText;
        const week = parentNode.querySelector('.week').innerText;
        const condition = parentNode.querySelector('.condition').innerText;
        const notes = parentNode.querySelector('.notes').innerText;

        parentNode.querySelector('.condition').innerText = 'Strugle'

        const cardInfo = {
            plantName,
            latin,
            bright,
            week,
            condition: 'Strugle',
            notes
        }


        const planexit = strugglingList.find(item => item.plantName == cardInfo.plantName);


        if (!planexit) {
            strugglingList.push(cardInfo);
        }
        // strugglingList = strugglingList.filter(item=> item.plantName != cardInfo.plantName)
        


    }
    calculateCount(); //call the function
    renderThriving()

})


// renderThriving function
function renderThriving() {
    filteredSection.innerHTML = '';
    // const newDiv = document.createElement('div');
    for (let thriv of thrivList) {
        console.log(thriv)
        const div = document.createElement('div');
        div.classList = 'border-2 p-6 space-y-4';
        div.innerHTML = `
        <h1 class="plant-name font-bold text-2xl">${thriv.plantName}</h1>
            <p class="latin">Latin Name</p>
            <div class="flex gap-2">
                <p class="bright bg-gray-300 p-1">Bright Indicate</p>
                <p class="week bg-gray-300 p-1">Weekly</p>
            </div>
            <p class="condition">${thriv.condition}</p>
            <p class="notes">New leaf unfurling by the east window.</p>
            <div class=" flex gap-5">
                <button class="btn btn-secondary">Thriv</button>
                <button class="btn btn-info">Strugle</button>
            </div>
        `
        filteredSection.appendChild(div)

    }


}
// renderThriving function
function renderstrugling() {
    filteredSection.innerHTML = '';
    // const newDiv = document.createElement('div');
    for (let strugle of strugglingList) {

        const div = document.createElement('div');

        div.classList = 'border-2 p-6 space-y-4';
        div.innerHTML = `
        <h1 class="plant-name font-bold text-2xl">${strugle.plantName}</h1>
            <p class="latin">Latin Name</p>
            <div class="flex gap-2">
                <p class="bright bg-gray-300 p-1">Bright Indicate</p>
                <p class="week bg-gray-300 p-1">Weekly</p>
            </div>
            <p class="condition">${strugle.condition}</p>
            <p class="notes">New leaf unfurling by the east window.</p>
            <div class=" flex gap-5">
                <button class="btn btn-secondary">Thriv</button>
                <button class="btn btn-info">Strugle</button>
            </div>
        `
        filteredSection.appendChild(div)

    }


};

