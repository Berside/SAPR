const addKernelBtn = document.querySelector('#add-kernel');
const addQBtn = document.querySelector('#add-Q');
const addFBtn = document.querySelector('#add-F');
const saveBtn = document.querySelector('#save');
const drawBtn = document.querySelector('#draw-kernels');
const leftCheck = document.querySelector('#left');
const rightCheck = document.querySelector('#right');
const canvasK = document.querySelector('#kernels-canvas');
const save = document.getElementById("Save");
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
let FCH = [];
class Kernel {
    constructor(Elem) {
        this.leftCheck = leftCheck.checked;
        this.rightCheck = rightCheck.checked;
        this.Elem = Elem;
        let nValue = Number(Elem.querySelector('.kernel-number').value);
        if (nValue <= 0) {
            alert("№ стержня должнен быть больше 0");
            nValue = '';
            return
        }
        if (nValue >= 6) {
            nValue = 5;
        }
        this._N = nValue;

        let lValue = Number(Elem.querySelector('.length').value);
        if (lValue <= 0) {
            alert("Длина стержня должна быть от 1 до 10");
            lValue = '';
            return
        }
        if (lValue >= 6) {
            lValue = 5;
        }
        this._L = lValue;
        let AValue = Number(Elem.querySelector('.square').value);
        if (AValue <= 0) {
            alert("Площадь должна быть от 1 до 10");
            AValue = '';
            return
        }
        if (AValue >= 6) {
            AValue = 5;
        }
        this._A = AValue;
        let sigValue = Number(Elem.querySelector('.sigma').value);
        if (sigValue <= 0) {
            alert("Длина стержня должна быть от 1 до 10");
            sigValue = '';
            return
        }
        this._sig = sigValue;
        let EValue = Number(Elem.querySelector('.e').value);
        if (EValue <= 0) {
            alert("Длина стержня должна быть от 1 до 10");
            EValue = '';
            return
        }
        this._E = EValue;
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

function readyForJob() {
    leftSupport = leftCheck.checked;
    rightSupport = rightCheck.checked;
    if (document.querySelector('.kernel-list').lastElementChild != null){
        num = document.querySelector('.kernel-list').lastElementChild.querySelector('.kernel-number').value;
        arr = []
        for (let i = 0; i < Kernels.length; i++)
        {
            arr.push(Kernels[i].N)
        }
        if (arr.indexOf(Number(num)) == -1){
            Kernels.push(new Kernel(document.querySelector('.kernel-list').lastElementChild));
        }
    }
    elem = document.querySelector('.Q-list').lastElementChild
    if (elem != null){
        Kernels[elem.querySelector('.q-number').value - 1].Q = elem.querySelector('.q-val').value;
    }
    elem = document.querySelector('.F-list').lastElementChild 
    if (elem != null){
        F[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-val').value;
        Fcheck[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-check').value;
    }
    for (let i = 0; i < F.length; i++){
        if (F[i] == null){
            F[i] = 0;
        }
    }  
    for (let i = 0; i < Fcheck.length; i++){
        if (Fcheck[i] == null){
            Fcheck[i] = 3;
        }
    }   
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
            console.log(Kernels[i].Q)
            console.log(Kernels.length)
            console.log(Fcheck);
            if (Fcheck[i] === '1') {
                console.log('Зашел в if')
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
    if (FILEtR == 1) {
        context = canvasK.getContext('2d');
        context.clearRect(0, 0, canvasK.width, canvasK.height);
        context.strokeStyle = 'white'; 
        context.beginPath();
        context.moveTo(20, canvasK.height/2);
        context.lineTo(canvasK.width-20, canvasK.height/2);
        context.stroke();
        qx=20
        ab = 20
        for (let i = 0; i<Kernels.length; i++) {
            context.fillStyle = 'white';
            context.font = "16pt Arial";
            context.strokeStyle = 'white'; 
            context.strokeRect(qx, canvasK.height/2-Kernels[i].kernel.A*60/2, Kernels[i].kernel.L*80, Kernels[i].kernel.A*60);
            context.fillText(`${Kernels[i].kernel.N}`, qx+Kernels[i].kernel.L/2*60, 295);
            console.log(FCH);
            if (FCH[i] === '1'){
                ab += Kernels[i].kernel.L*80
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
            }
            if (Kernels[i].kernel.Q > 0){
                for (let j = qx+10; j<=qx+Kernels[i].kernel.L*80; j=j+25){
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
            } else if (Kernels[i].kernel.Q < 0) {
                for (let j = qx; j<=qx+Kernels[i].kernel.L*80-10; j=j+10){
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
            ab+=Kernels[i].kernel.L*80;
            qx+=Kernels[i].kernel.L*80;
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

ftriger = 0;
F = [];
addFBtn.addEventListener('click', (e) => {
    e.preventDefault();
    ready = 0
    elem = document.querySelector('.F-list').lastElementChild
    if (ftriger != 0){
        F[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-val').value;
        Fcheck[elem.querySelector('.f-number').value - 1] = elem.querySelector('.f-check').value;
    } 
    if ( !ftriger ){ ftriger = 1; }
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

function createBlob(data) {
    return new Blob([JSON.stringify(data)], {type: 'application/json'});
}

function serializeState() {
    const kernels = Kernels.map(kernel => ({
        N: kernel.N,
        L: kernel.L,
        A: kernel.A,
        sig: kernel.sig,
        E: kernel.E,
        Q: kernel.Q,
    }));

    const qValues = Kernels.map(kernel => kernel.Q);
    const fValues = F;
    const leftCheck1 = leftCheck.checked
    const rightCheck1 = rightCheck.checked
    const FcheckV = Fcheck;
    for (let i = 0; i < FcheckV.length; i++){
        if (FcheckV[i] == null){
            FcheckV[i] = 3;
        }
    }  
    return {
        kernels: kernels,
        qValues: qValues,
        fValues: fValues,
        leftCheck: leftCheck1,
        rightCheck: rightCheck1,
        FcheckV:FcheckV
    };
}
function downloadAsFile(blob, filename) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
document.getElementById("Save").addEventListener('click', () => {
    const serializedState = serializeState();
    localStorage.setItem('kernelState', JSON.stringify(serializedState));
    alert('Данные сохранены успешно');
    const blob = createBlob(serializedState);
    const filename = 'kernel_state.json';
    downloadAsFile(blob, filename);
    document.querySelectorAll('.kernel-number').forEach(input => input.value = '');
    document.querySelectorAll('.length').forEach(input => input.value = '');
    document.querySelectorAll('.square').forEach(input => input.value = '');
    document.querySelectorAll('.sigma').forEach(input => input.value = '');
    document.querySelectorAll('.e').forEach(input => input.value = '');
    Kernels.forEach(kernel => {
        kernel.leftCheck = false;
        kernel.rightCheck = false;
    });
});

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
        const numberInput = document.createElement('input');
        numberInput.className = 'kernel-number';
        numberInput.value = kernel.N;
        kernelElement.appendChild(numberInput);
        const lengthInput = document.createElement('input');
        lengthInput.className = 'length check-error';
        lengthInput.value = kernel.L;
        kernelElement.appendChild(lengthInput);
        const squareInput = document.createElement('input');
        squareInput.className ='square check-error';
        squareInput.value = kernel.A;
        kernelElement.appendChild(squareInput);
        const sigmaInput = document.createElement('input');
        sigmaInput.className ='sigma check-error';
        sigmaInput.value = kernel.sig;
        kernelElement.appendChild(sigmaInput);
        const eInput = document.createElement('input');
        eInput.className = 'e check-error';
        eInput.value = kernel.E;
        kernelElement.appendChild(eInput);
        kernelsContainer.appendChild(kernelElement);
    });

    const QList = document.querySelector('.Q-list');
    QList.innerHTML = '';

    loadedData.qValues.forEach((qValue, index) => {
        const qElement = document.createElement('div');
        qElement.className = 'row justify-content-start q';
        const numberInput = document.createElement('input');
        numberInput.className = 'q-number';
        numberInput.value = index + 1;
        qElement.appendChild(numberInput);
        const valueInput = document.createElement('input');
        valueInput.className = 'q-val';
        valueInput.value = Number(qValue);
        qElement.appendChild(valueInput);
        QList.appendChild(qElement);
    });

    const FList = document.querySelector('.F-list');
    FList.innerHTML = '';
    FCH = loadedData.FcheckV
    console.log(FCH)
    loadedData.fValues.forEach((fValue, index) => {
        const fElement = document.createElement('div');
        fElement.className = 'row justify-content-start f';
        const numberInput = document.createElement('input');
        numberInput.className = 'f-number';
        numberInput.value = index + 1;
        fElement.appendChild(numberInput);
        const valueInput = document.createElement('input');
        valueInput.className = 'f-val';
        valueInput.value = Number(fValue);
        fElement.appendChild(valueInput);
        const Сheck = document.createElement('input');
        Сheck.className = 'f-check';
        Сheck.value = FCH[index];
        fElement.appendChild(Сheck);
        FList.appendChild(fElement);
    });
    leftCheck.checked = loadedData.leftCheck;
    rightCheck.checked = loadedData.rightCheck;
    FILEtR = 1;
    const Ker = Object.values(loadedData.kernels);
    const QL = Object.values(loadedData.qValues);
    if (Ker.length > 0 && QL.length > 0) {
        const kernels = Ker.map((kernel, index) => ({
            kernel: {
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
            }
        }));
        Kernels.push(...kernels);
    }
}