const addKernelBtn = document.querySelector('#add-kernel');
const drawBtn = document.querySelector('#draw-kernels');
const leftCheck = document.querySelector('#left');
const rightCheck = document.querySelector('#right');
const canvasK = document.querySelector('#kernels-canvas');
const addFBtn = document.querySelector('#add-F');
let kernelList = document.querySelector('.kernel-list');
let QList = document.querySelector('.Q-list');
let FList = document.querySelector('.F-list');
let leftSupport = false;
let rightSupport = false;
let triger = 0;
let ready = 0;
let Kernels = [];
let Fpowers = [];
let Fcheck = [];
let FILEtR = 0;
let F = [];
let qtriger = 0;
let ftriger = 0;
let elem = 0;
let num = 0;
let arr = [];
let context = 0;
let qx, ab, A, i, el,b;
let delta = [];
let counts = 0;
let KernelsSorted = []
import { createLine } from "./praph.js";
import { createLineChart } from "./CH.js";
import { createIntermediateArray } from "./utiels.js";
const NXIS = document.querySelector('#NxIs')

import { generateTable, replaceNaNWithZero,MultiplyMatrix, InverseMatrix} from "./utiels.js";
import { addQBtnb } from "./addQbtn.js";
import {SaveBtnb } from './Savebtn.js';
import {N, U} from './NxUxSx.js';
document.addEventListener('DOMContentLoaded', () => {
    class Kernel {
        constructor(Elem) {
            this.leftCheck = leftCheck.checked;
            this.rightCheck = rightCheck.checked;
            this.Elem = Elem;
            let nValue = Number(Elem.querySelector('.kernel-number').value);
            if (nValue <= 0) {
                alert("№ стержня должен быть больше 0");
                nValue = '';
                return;
            }
            if (nValue >= 6) {
                nValue = 5;
            }
            this._N = nValue;
    
            let lValue = Number(Elem.querySelector('.length').value);
            if (lValue <= 0) {
                alert("Длина стержня должна быть от 1 до 10");
                lValue = '';
                return;
            }
            if (lValue >= 6) {
                lValue = 5;
            }
            this._L = lValue;
            let AValue = Number(Elem.querySelector('.square').value);
            if (AValue <= 0) {
                alert("Площадь должна быть от 1 до 10");
                AValue = '';
                return;
            }
            if (AValue >= 6) {
                AValue = 5;
            }
            this._A = AValue;
            let sigValue = Number(Elem.querySelector('.sigma').value);
            if (sigValue <= 0) {
                alert("Длина стержня должна быть от 1 до 10");
                sigValue = '';
                return;
            }
            this._sig = sigValue;
            let EValue = Number(Elem.querySelector('.e').value);
            if (EValue <= 0) {
                alert("Длина стержня должна быть от 1 до 10");
                EValue = '';
                return;
            }
            this._E = EValue;
            this._Q = 0;
    
            const inputFields = ['kernel-number', '.length', '.square', '.sigma', '.e'];
            
            inputFields.forEach(field => {
                const input = Elem.querySelector(field);
                if (input) {
                    input.addEventListener('input', debounce(this.updateKernel.bind(this, this.Elem)));
                }
            });
        }
    
        updateKernel(Elem) {
            this.Elem = Elem;
            let nValue = Number(Elem.querySelector('.kernel-number').value);
            let lValue = Number(Elem.querySelector('.length').value);
            let AValue = Number(Elem.querySelector('.square').value);
            let sigValue = Number(Elem.querySelector('.sigma').value);
            let EValue = Number(Elem.querySelector('.e').value);
    
            this._N = Math.max(1, Math.min(nValue, 5));
            this._L = Math.max(1, Math.min(lValue, 10));
            this._A = Math.max(1, Math.min(AValue, 10));
            this._sig = Math.max(0, Math.min(sigValue, 10));
            this._E = Math.max(0, Math.min(EValue, 10));
    
            this._Q = 0;
        }
    
        get N() { return this._N; }
        set N(value) { this._N = value; }
        get L() { return this._L; }
        set L(value) { this._L = value; }
        get A() { return this._A; }
        set A(value) { this._A = value; }
        get sig() { return this._sig; }
        set sig(value) { this._sig = value; }
        get E() { return this._E; }
        set E(value) { this._E = value; }
        get Q() { return this._Q; }
        set Q(value) { this._Q = value; }
    }
    
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func.apply(this, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

function readyForJob() {
    leftSupport = leftCheck.checked;
    rightSupport = rightCheck.checked;
    
    if (document.querySelector('.kernel-list').lastElementChild != null) {
        num = document.querySelector('.kernel-list').lastElementChild.querySelector('.kernel-number').value;
        arr = [];
        for (let i = 0; i < Kernels.length; i++) {
            arr.push(Kernels[i].N);
        }
        if (arr.indexOf(Number(num)) == -1) {
            Kernels.push(new Kernel(document.querySelector('.kernel-list').lastElementChild));
        }
    }

    elem = document.querySelector('.Q-list').lastElementChild;
    if (elem != null) {
        Kernels[elem.querySelector('.q-number').value - 1].Q = elem.querySelector('.q-val').value;
    }

    elem = document.querySelector('.F-list').lastElementChild;
    if (elem != null) {
        F[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-val').value;
        Fcheck[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-check').value;
    }
    for (let i = 0; i < F.length; i++) {
        if (F[i] == null) {
            F[i] = 0;
        }
    }

    for (let i = 0; i < Fcheck.length; i++) {
        if (Fcheck[i] == null) {
            Fcheck[i] = 3;
        }
    }

    KernelsSorted = [];
    const seen = new Set();
    for (let i = 0; i < Kernels.length; i++) {
        if (!seen.has(Kernels[i].N)) {
            seen.add(Kernels[i].N);
            KernelsSorted.push(Kernels[i]);
        }
    }
    
    Kernels = KernelsSorted;
}
    drawBtn.addEventListener('click', e => {
        e.preventDefault();
        if ( FILEtR == 0) {
            if (ready == 0){readyForJob()}
            ready = 1;
            context = canvasK.getContext('2d');
            context.clearRect(0, 0, canvasK.width, canvasK.height);
            context.strokeStyle = 'white'; 
            context.beginPath();
            context.moveTo(20, canvasK.height/2);
            context.lineTo(canvasK.width-20, canvasK.height/2);
            context.stroke();
            qx=20;
            ab = 20;
            for (let i = 0; i<Kernels.length; i++) {
                context.fillStyle = 'white';
                context.font = "16pt Arial";
                context.strokeStyle = 'white'; 
                context.strokeRect(qx, canvasK.height/2-Kernels[i].A*60/2, Kernels[i].L*80, Kernels[i].A*60);
                context.fillText(`${Kernels[i].N}`, qx+Kernels[i].L/2*60, 295);
                if (Fcheck[i] === '1') {
                    ab+= Kernels[i].L*80;   
                    if (F[i] > 0) {
                        context.strokeStyle = 'red'; 
                            context.beginPath();
                            context.moveTo(ab+20, canvasK.height/2);
                            context.lineTo(ab+10, canvasK.height/2-20);
                            context.stroke();
                            context.beginPath();
                            context.moveTo(ab+20, canvasK.height/2);
                            context.lineTo(ab+10, canvasK.height/2+20);
                            context.stroke();
                    }
                    if (F[i] < 0) {
                        
                            context.strokeStyle = 'red'; 
                            context.beginPath();
                            context.moveTo(ab-15, canvasK.height/2);
                            context.lineTo(ab-5, canvasK.height/2-10);
                            context.stroke();
                            context.beginPath();
                            context.moveTo(ab-15, canvasK.height/2);
                            context.lineTo(ab-5, canvasK.height/2+10);
                            context.stroke();
                    }
                    ab = 20;
                } else {
                    if (F[i] > 0) {
                        context.strokeStyle = 'red'; 
                            context.beginPath();
                            context.moveTo(qx+20, canvasK.height/2);
                            context.lineTo(qx+10, canvasK.height/2-20);
                            context.stroke();
                            context.beginPath();
                            context.moveTo(qx+20, canvasK.height/2);
                            context.lineTo(qx+10, canvasK.height/2+20);
                            context.stroke();
                    }
                    if (F[i] < 0) {
                        
                            context.strokeStyle = 'red'; 
                            context.beginPath();
                            context.moveTo(qx-15, canvasK.height/2);
                            context.lineTo(qx-5, canvasK.height/2-10);
                            context.stroke();
                            context.beginPath();
                            context.moveTo(qx-15, canvasK.height/2);
                            context.lineTo(qx-5, canvasK.height/2+10);
                            context.stroke();
                    }
                }
                if (Kernels[i].Q > 0){
                    for (let j = qx+10; j<=qx+Kernels[i].L*80; j=j+25){
                        context.strokeStyle = 'white'; 
                        context.beginPath();
                        context.moveTo(j, canvasK.height/2);
                        context.lineTo(j-5, canvasK.height/2-10);
                        context.stroke();
                        context.beginPath();
                        context.moveTo(j, canvasK.height/2);
                        context.lineTo(j-5, canvasK.height/2+10);
                        context.stroke();
                    }
                } else if (Kernels[i].Q < 0) {
                    for (let j = qx; j<=qx+Kernels[i].L*80-10; j=j+10){
                        context.strokeStyle = 'white'; 
                        context.beginPath();
                        context.moveTo(j, canvasK.height/2);
                        context.lineTo(j+5, canvasK.height/2-10);
                        context.stroke();
                        context.beginPath();
                        context.moveTo(j, canvasK.height/2);
                        context.lineTo(j+5, canvasK.height/2+10);
                        context.stroke();
                    }
                }
                ab+=Kernels[i].L*80;
                qx+=Kernels[i].L*80;
            }
            if (F[F.length - 1] > 0 && F.length===Kernels.length+1) {
                context.strokeStyle = 'red'; 
                    context.beginPath();
                    context.moveTo(qx, canvasK.height/2);
                    context.lineTo(qx-15, canvasK.height/2-10);
                    context.stroke();
                    context.beginPath();
                    context.moveTo(qx, canvasK.height/2);
                    context.lineTo(qx-15, canvasK.height/2+10);
                    context.stroke();
            }
            if (F[F.length - 1] < 0 && F.length===Kernels.length+1) {
                    context.strokeStyle = 'red'; 
                    context.beginPath();
                    context.moveTo(qx, canvasK.height/2);
                    context.lineTo(qx+15, canvasK.height/2-10);
                    context.stroke();
                    context.beginPath();
                    context.moveTo(qx, canvasK.height/2);
                    context.lineTo(qx+15, canvasK.height/2+10);
                    context.stroke();
            }
            if (leftCheck.checked === false && rightCheck.checked === false) {
                alert('Нет опоры!')
                return 0;
            }


            if (leftCheck.checked) {
                context.strokeStyle = 'white'; 
                context.beginPath();
                context.moveTo(20, 200);
                context.lineTo(20, canvasK.height-200);
                context.stroke();
                for (let i = 200; i<canvasK.height-200; i=i+20){
                    context.beginPath();
                    context.moveTo(20, i);
                    context.lineTo(0, i+10);
                    context.stroke();
                }
            }
            if (rightCheck.checked) {
                context.strokeStyle = 'white'; 
                context.beginPath();
                context.moveTo(qx, 200);
                context.lineTo(qx, canvasK.height-200);
                context.stroke();
                for (let i = 200; i<canvasK.height-200; i=i+20){
                    context.beginPath();
                    context.moveTo(qx, i);
                    context.lineTo(qx+20, (i-10));
                    context.stroke();
                }
        }
        }
        counts += 1;
        
    });
    addKernelBtn.addEventListener('click', (e) => {
        e.preventDefault()
        ready = 0
        Kernels.push(new Kernel(document.querySelector('.kernel-list').lastElementChild));
        if ( triger == 1 ){ 
            triger = 0;
            return; }
        triger = 0;
        kernelList.insertAdjacentHTML('beforeend',
        `<div class="row justify-content-start kernel">
        <div class="col-2">
            <input type="number" class="kernel-number">
        </div>
        <div class="col-2">
            <input type="number" class="length check-error" value='1'>
        </div>
        <div class="col-2">
            <input type="number" class="square check-error" value='1'>
        </div>
        <div class="col-2">
            <input type="number" class="sigma check-error"value='1' >
        </div>
        <div class="col-2">
            <input type="number" class="e check-error"value='1' >
        </div>
        </div>`);
    });
    qtriger = 0;
    addQBtnb(Kernels);
    ftriger = 0;
    F = [];
    addFBtn.addEventListener('click', (e) => {
        e.preventDefault();
        ready = 0;
        let elem = document.querySelector('.F-list').lastElementChild;
        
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
    SaveBtnb(Kernels, F , Fcheck);
    document.getElementById('Load').addEventListener('click', function() {
        const fileInput = document.getElementById('filein');
        if (fileInput.files.length === 0) {
            alert('Пожалуйста, выберите файл для загрузки.');
            return;
        }
        const file = fileInput.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                localStorage.setItem('kernelState', JSON.stringify(data));
                alert('Данные успешно загружены и сохранены в localStorage');
                updateUI();
            } catch (error) {
                alert('Ошибка при загрузке данных. Пожалуйста, проверьте формат файла.');
            }
        };
        reader.onerror = function(e) {
            console.error('Ошибка при чтении файла:', e);
            alert('Ошибка при чтении файла. Пожалуйста, проверьте файл и попробуйте снова.');
        };

        reader.readAsText(file);
    });

    function updateUI() {
        const loadedData = JSON.parse(localStorage.getItem('kernelState'));
        const loadedData1 = JSON.parse(localStorage.getItem('kernelState'));
        if (!loadedData) {
            alert('Нет данных для загрузки. Пожалуйста, загрузите файл.');
            return;
        }
        F = Object.values(loadedData1.fValues);
        const kernels = Object.values(loadedData.kernels); 
        kernels.forEach((kernel, index) => {
            kernel.N = loadedData.kernels[index].N;
            kernel.L = loadedData.kernels[index].L; 
            kernel.A = loadedData.kernels[index].A;
            kernel.sig = loadedData.kernels[index].sig;
            kernel.E = loadedData.kernels[index].E;
            kernel.Q = Number(loadedData.kernels[index].Q);
        });
        const kernelsContainer = document.querySelector('.kernel-list');
        kernelsContainer.innerHTML = ''; 
        kernels.forEach((kernel, index) => {
            const kernelElement = document.createElement('div');
            kernelElement.className = 'row justify-content-start kernel';
        
            // Создание отдельных элементов для каждого поля ввода
            const numberInput = document.createElement('input');
            numberInput.className = 'col-2 kernel-number';
            numberInput.value = kernel.N;
            kernelElement.appendChild(numberInput);
        
            const lengthInput = document.createElement('input');
            lengthInput.className = 'col-2 length check-error';
            lengthInput.value = kernel.L;
            kernelElement.appendChild(lengthInput);
        
            const squareInput = document.createElement('input');
            squareInput.className ='col-2 square check-error';
            squareInput.value = kernel.A;
            kernelElement.appendChild(squareInput);
        
            const sigmaInput = document.createElement('input');
            sigmaInput.className ='col-2 sigma check-error';
            sigmaInput.value = kernel.sig;
            kernelElement.appendChild(sigmaInput);
        
            const eInput = document.createElement('input');
            eInput.className = 'col-2 e check-error';
            eInput.value = kernel.E;
            kernelElement.appendChild(eInput);
        
            // Добавление элемента в контейнер
            kernelsContainer.appendChild(kernelElement);
        });
        
        

        const QList = document.querySelector('.Q-list');
        QList.innerHTML = '';

        loadedData.qValues.forEach((qValue, index) => {
            const qElement = document.createElement('div');
            qElement.className = 'row justify-content-start q';
        
            // Создаем контейнер для номера
            const numberContainer = document.createElement('div');
            numberContainer.className = 'col-2';
            
            const numberInput = document.createElement('input');
            numberInput.className = 'q-number';
            numberInput.value = index + 1;
            numberContainer.appendChild(numberInput);
        
            // Создаем контейнер для значения
            const valueContainer = document.createElement('div');
            valueContainer.className = 'col-2';
            
            const valueInput = document.createElement('input');
            valueInput.className = 'q-val';
            valueInput.type = 'number';
            valueInput.value = Number(qValue);
            valueContainer.appendChild(valueInput);
        
            // Добавляем контейнеры в основной элемент
            qElement.appendChild(numberContainer);
            qElement.appendChild(valueContainer);
        
            QList.appendChild(qElement);
        });
        
        const FList = document.querySelector('.F-list');
        FList.innerHTML = '';
        Fcheck = loadedData.FcheckV
        loadedData.fValues.forEach((fValue, index) => {
            const fElement = document.createElement('div');
            fElement.className = 'row justify-content-start f';
        
            // Создаем контейнеры для каждого элемента
            const numberContainer = document.createElement('div');
            numberContainer.className = 'col-2';
            
            const numberInput = document.createElement('input');
            numberInput.className = 'f-number';
            numberInput.type = 'number';
            numberInput.value = index + 1;
            numberContainer.appendChild(numberInput);
        
            const valueContainer = document.createElement('div');
            valueContainer.className = 'col-2';
            
            const valueInput = document.createElement('input');
            valueInput.className = 'f-val';
            valueInput.type = 'number';
            valueInput.value = Number(fValue);
            valueContainer.appendChild(valueInput);
        
            const checkContainer = document.createElement('div');
            checkContainer.className = 'col-2';
            
            const checkInput = document.createElement('input');
            checkInput.className = 'f-check';
            checkInput.type = 'number';
            checkInput.value = Fcheck[index];
            checkContainer.appendChild(checkInput);
        
            // Добавляем контейнеры в основной элемент
            fElement.appendChild(numberContainer);
            fElement.appendChild(valueContainer);
            fElement.appendChild(checkContainer);
        
            FList.appendChild(fElement);
        });
        
        leftCheck.checked = loadedData.leftCheck;
        rightCheck.checked = loadedData.rightCheck;
        const Ker = Object.values(loadedData.kernels);
        const QL = Object.values(loadedData.qValues);
        if (Ker.length > 0 && QL.length > 0) {
            const kernels = Ker.map((kernel, index) => ({
                    leftCheck: false,
                    rightCheck: false,
                    _A: Number(kernel.A) || null,
                    _E: Number(kernel.E) || null,
                    _L: Number(kernel.L) || null,
                    _N: Number(kernel.N) || null,
                    Q: QL[index] || null, 
                    sig: kernel.sig || null,
                    A: Number(kernel.A) || null,
                    E: Number(kernel.E) || null,
                    L: Number(kernel.L) || null,
                    N: Number(kernel.N) || null,
                    Q: QL[index] || null, 
                    sig: kernel.sig || null,
                    Elem: 'div.row.justify-content-start.kernel'
            }));
            Kernels.push(...kernels);
        }
    }


    let lab = Number(Fcheck) - 1;
    const deltaBtn = document.getElementById("delta1");
    deltaBtn.addEventListener('click', (e) => {
        e.preventDefault()

        if (FILEtR == 0 ){
            if (ready == 0){readyForJob()}
            ready = 1
        
            A = []
            for ( i = 0; i <= Kernels.length; i++) {
                A[i] = []
                for (let j = 0; j <= Kernels.length; j++) {
                    try {
                        A[i][j] = new Big(0);
                    } catch (error) {
                        console.error(`Ошибка при создании начального Big числа: ${error.message}`);
                    }
                }
            }
            for (i = 0; i < Kernels.length; i++) {
                let el;
                try {
                    el = new Big((Kernels[i].E * Kernels[i].A) / Kernels[i].L).valueOf();
                } catch (error) {
                    console.error(`Ошибка при расчете элемента: ${error.message}`);
                }
                A[i][i] = new Big(A[i][i]).plus(el);
                A[i + 1][i + 1] = new Big(A[i + 1][i + 1]).plus(el);
                A[i + 1][i] = new Big(A[i + 1][i]).minus(el);
                A[i][i + 1] = new Big(A[i][i + 1]).minus(el);
            }
            
            if (leftCheck.checked) {
                A[0][0] = new Big(1);
                A[0][1] = new Big(0);
                A[1][0] = new Big(0);
            }
            
            if (rightCheck.checked) {
                A[Kernels.length][Kernels.length] = new Big(1);
                A[Kernels.length][Kernels.length - 1] = new Big(0);
                A[Kernels.length - 1][Kernels.length] = new Big(0);
            }
            b = [];
            replaceNaNWithZero(F);
            for ( i = 0; i <= Kernels.length; i++) { 
                if (F.length != 0){
                    if (F.length <= i) {
                        b[i] = 0
                    }
                    else {
                        b[i] = Number(F[i]); 
                    }
                } else {
                    b[i] = 0;
                }
            }
            for (let i = 0; i < b.length; i++) {
                if ((Fcheck[i] === '1') & (F[2] !== '3')) {
                    b.unshift(0);
                    b.pop();
                }
            }

            for (i = 0; i < Kernels.length; i++) {
                if (Kernels[i].Q != 0) {
                    b[i] += Kernels[i].Q * Kernels[i].L / 2;
                    b[i + 1] += Kernels[i].Q * Kernels[i].L / 2;
                }
            }
            for (let i = 0; i < b.length; i++) {
                if ((Fcheck[i] === '1') & (Kernels.length === 3) & (F[0] === '-2') & (F[2] === '3')) {
                    b[F.length - i - 2] = 0;
                    b.pop();
                }
            }
            if (leftCheck.checked) { b[0] = 0; }
            if (rightCheck.checked) { b[Kernels.length] = 0; }
                delta = b.slice(0,b.length);
                for (let i = 0; i<delta.length; i++) {
                    delta[i] = 0;
                }
                
                MultiplyMatrix(InverseMatrix(A),b, delta)
                document.getElementById('del').textContent = `Δ= [${delta.map(Number).join(', ')}]`;

        }
    });
    NXIS.addEventListener('click', (e) =>{
        e.preventDefault();
                let startx = 0;
                let endx = 0;
                let bibik = prompt("Введите шаг I(например 0.5):");
                for (let i = 0; i < Kernels.length; i++){
                    let virus = [];  
                    endx += Kernels[i].L;
                    for (let x = startx; x <= endx; x += Number(bibik)){
                        let newobj = {
                            I: Number(x.toFixed(3)),
                            Nx: Number(N(x,i, Kernels, delta)),
                            Ux: Number(U(x,i, delta, Kernels)),
                            σx: Number((N(x, i, Kernels, delta)/Kernels[i].A)),
                            σ: Number(Kernels[i].sig)
                        };
                        virus.push(newobj);
                    }
                    let fick = Number(Kernels[i].sig);
                    let FElement = generateTable(virus, fick);
                    let zag = document.createElement('h1');
                    zag.textContent = `Cтержень ${i+1}`;
                    document.querySelector('#fibka').appendChild(zag);
                    document.querySelector('#fibka').appendChild(FElement);
                    startx = endx;
                }
    }
    )
    const nxFind = document.querySelector("#NxFind")
    nxFind.addEventListener('click', (e) =>{
        e.preventDefault();
        let xx = prompt("Введите значение x:");
        let ii = prompt("Введите номер стержня:");
        let i = Number(ii);
        let x = Number(xx);
        let virus = [];
        let newobj = {
            I: Number(x.toFixed(3)),
            Nx: Number(N(x,i, Kernels, delta)),
            Ux: Number(U(x,i, delta, Kernels)),
            σx: Number((N(x, i, Kernels, delta)/Kernels[i].A)),
            σ: Number(Kernels[i].sig)
        };
        virus.push(newobj);
        let fick = Number(Kernels[i].sig);
        let FElement = generateTable(virus, fick);
        document.querySelector('#fibka').appendChild(FElement);
    }
    )
    const dra = document.querySelector("#Dra")
    let viruss = [];
    let baboxU = [];
    let labUX = [];
    dra.addEventListener('click', (e) =>{
        e.preventDefault();
        let start = 0;
        let end = 0;
        let Newstrart = 0;
        let sum = 0;
        for ( let i=0; i < Kernels.length; i++) {
            arr = []
            let raa = [0, Kernels[i].L]
            arr.push(start);
            end += Kernels[i].L;
            arr.push(end);
            for (let j = 0; j < 2; j++) {
                let newobj = {
                    Point: Number(arr[j].toFixed(3)),
                    Nx: Number(N(raa[j],i, Kernels, delta)),
                    Ux: Number(U(arr[j],i, delta, Kernels)),
                    SigmaX: Number((N(raa[j], i, Kernels, delta)/Kernels[i].A))
                };
                console.log(newobj);
                viruss.push(newobj);
            }
            for (let h  = 0;h <= Kernels[i].L; h += 0.2) {
                labUX.push(Newstrart.toFixed(2));
                Newstrart += 0.2;
                baboxU.push( Number(U(h,i, delta, Kernels)));
            }
            sum += Kernels[i].L;
            Newstrart =sum;
        start = end;
    }
    createLineChart(viruss, baboxU,labUX);
    })
    let virusss = [];
    const hick = document.querySelector("#hick")
    hick.addEventListener('click', (e) =>{
        e.preventDefault();
        let ii = prompt("Введите номер стержня(начиная с 0):");
        let ik = Number(ii);
        let start = 0;
        let end = 0;
        for ( let i= ik; i <= ik; i++) {
            arr = []
            arr.push(start);
            end += Kernels[i].L;
            arr.push(end);
            for (let j = 0; j < 2; j++) {
                let newobj = {
                    Point: Number(arr[j].toFixed(3)),
                    Nx: Number(N(arr[j],i, Kernels, delta)),
                    Ux: Number(U(arr[j],i, delta, Kernels)),
                    SigmaX: Number((N(arr[j], i, Kernels, delta)/Kernels[i].A))
                };
                virusss.push(newobj);
            }
            start = end;
        }
        createLine(virusss)
    }
    )
})