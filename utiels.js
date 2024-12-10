export function generateTable(array, fick, n) {
    let table = document.createElement('table');
    let headerRow = table.createTHead();
    let headerCells = [];
    
    Object.keys(array[0]).forEach((key, index) => {
        let headerCell = document.createElement('th');
        headerCell.textContent = key;
        headerRow.appendChild(headerCell);
        headerCells.push(headerCell);
        headerCell.setAttribute('data-sigma', array[0][key]);
    });
    
    array.forEach(obj => {
        let row = table.insertRow();
        Object.values(obj).forEach((value, index) => {
            let cell = row.insertCell();
            cell.textContent = value;
            console.log(obj['σ'])
            changeCellColor(cell, obj['σ'], fick);
            cell.setAttribute('data-sigma', obj['σ']);
        });
    });
    
    return table;
}


function changeCellColor(cell, value, fick) {
    console.log(Math.abs(Number(value)));
    console.log(Number(cell.getAttribute('data-sigma')));
    if (Math.abs(Number(value)) > Number(fick)) {
        cell.style.backgroundColor = 'red';
    }
}



export function createBlob(data) {
    return new Blob([JSON.stringify(data)], {type: 'application/json'});
}
export function downloadAsFile(blob, filename) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
export function replaceNaNWithZero(arr) {
    return arr.map(element => 
        isNaN(element) ? 0 : element
    );
}
export function shiftArray(array, zeros) {
    const result = [...array];
    if (zeros >= 0 && zeros <= array.length) {
        result.unshift(...Array(zeros).fill(0));
    }
    return result;
}
export function Determinant(A) 
{
    let N = A.length, B = [], denom = 1, exchanges = 0;
    for (let i = 0; i < N; ++i)
    { B[ i ] = [];
    for (let j = 0; j < N; ++j) B[ i ][j] = A[ i ][j];
    }
    for (let i = 0; i < N-1; ++i)
    { let maxN = i, maxValue = Math.abs(B[ i ][ i ]);
    for (let j = i+1; j < N; ++j)
        { let value = Math.abs(B[j][ i ]);
        if (value > maxValue){ maxN = j; maxValue = value; }
        }
    if (maxN > i)
        { let temp = B[ i ]; B[ i ] = B[maxN]; B[maxN] = temp;
        ++exchanges;
        }
    else { if (maxValue == 0) return maxValue; }
    let value1 = B[ i ][ i ];
    for (let j = i+1; j < N; ++j)
        { let value2 = B[j][ i ];
        B[j][ i ] = 0;
        for (let k = i+1; k < N; ++k) B[j][k] = (B[j][k]*value1-B[ i ][k]*value2)/denom;
        }
    denom = value1;
    }
    if (exchanges%2) return -B[N-1][N-1];
    else return B[N-1][N-1];
}
export function AdjugateMatrix(A)
{                                        
    let N = A.length, adjA = [];
    for (let i = 0; i < N; i++)
    { adjA[ i ] = [];
    for (let j = 0; j < N; j++)
        { let B = [], sign = ((i+j)%2==0) ? 1 : -1;
        for (let m = 0; m < j; m++)
        { B[m] = [];
            for (let n = 0; n < i; n++)   B[m][n] = A[m][n];
            for (let n = i+1; n < N; n++) B[m][n-1] = A[m][n];
        }
        for (let m = j+1; m < N; m++)
        { B[m-1] = [];
            for (let n = 0; n < i; n++)   B[m-1][n] = A[m][n];
            for (let n = i+1; n < N; n++) B[m-1][n-1] = A[m][n];
        }
        adjA[ i ][j] = sign*Determinant(B);
        }
    }
    return adjA;
}
export function MultiplyMatrix(A,B, delta)
{
    let N = A.length;
    for (let i = 0; i < N; i++) {
        delta[i] = new Big(0);
    }
    for (let i = 0; i < B.length; i++)
    {
        for (let j = 0;j < B.length; j++)
        {
            try {
                if (isNaN(Number(B[j]) )){
                    B[j] = 0;
                }
                let result = new Big(A[i][j]).times(new Big(B[j]));
                delta[i] = delta[i].plus(result);
            } catch (error) {
                console.error(`Ошибка при умножении или сложении в индексе (${i}, ${j}): ${error.message}`);
            }
        }
    }
}
export function InverseMatrix(A)   
{   
    let det = Determinant(A).valueOf();                
    if (det == 0) {
        console.warn("Determinant is zero");
        return false; 
    }
    let N = A.length;
    A = AdjugateMatrix(A);
    for (let i = 0; i < N; i++)
    { for (let j = 0; j < N; j++) A[ i ][j] /= det; }
    return A;
}

export function createIntermediateArray(start, end, step = 0.1) {
    const length = Math.floor((end - start) / step) + 1;
    return Array.from({length}, (_, i) => 
      start + (i * step)
    );
  }
  