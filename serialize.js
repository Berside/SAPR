const leftCheck = document.querySelector('#left');
const rightCheck = document.querySelector('#right');
export function serializeState(Kernels, F, Fcheck) {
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