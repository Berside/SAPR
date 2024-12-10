
const addQBtn = document.querySelector('#add-Q');
let QList = document.querySelector('.Q-list');
let ready = 0;
let Kernels = [];
let qtriger = 0;
let elem = 0;
export function addQBtnb(Kernels) {
    addQBtn.addEventListener('click', (e) => {
        e.preventDefault();
        ready = 0
        elem = document.querySelector('.Q-list').lastElementChild
        if (qtriger != 0){
            Kernels[elem.querySelector('.q-number').value - 1].Q = elem.querySelector('.q-val').value;
        }
        if ( !qtriger ){ qtriger = 1; }
        QList.insertAdjacentHTML('beforeend',
        `<div class="row justify-content-start q">
        <div class="col-2">
            <input type="number" class="q-number" value='1'>
        </div>
        <div class="col-2">
            <input type="number" class="q-val" value='1'>
        </div>
        </div>`);
    });
}