
let ready = 0;
let ftriger = 0;
let F = [];
let Fcheck = [];
let FList = document.querySelector('.F-list');
const addFBtn = document.querySelector('#add-F');
let elem = 0
export function addFBtnListener() {
    addFBtn.addEventListener('click', (e) => {
        e.preventDefault();
        ready = 0;
        elem = document.querySelector('.F-list').lastElementChild;
        
        if (ftriger != 0){
            F[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-val').value;
            Fcheck[elem.querySelector('.f-check').value] = elem.querySelector('.f-check').checked;
        } 
        
        if ( !ftriger ){
            ftriger = 1;
        }
        FList.insertAdjacentHTML('beforeend',
        `<div class="row justify-content-start f">
        <div class="col-2">
            <input type="number" class="f-number" value='1'>
        </div>
        <div class="col-2">
            <input type="number" class="f-val" value='1'>
        </div>
        <div class="col-2">
            <input type="number" class="f-check" value='0'>
        </div>
        </div>`);
    });
    return elem;
}
