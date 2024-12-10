export function N( x, i, Kernels, delta) {
    let result = (Number(Kernels[i].E) * Number(Kernels[i].A) * (Number(delta[i + 1]) - Number(delta[i])) / Number(Kernels[i].L) + (Number(Kernels[i].Q) * Number(Kernels[i].L)) / 2 * (1 - 2 * Number(x) / Number(Kernels[i].L)))
    return result.toFixed(3);
}
export function U(x, i, delta, Kernels) {
    let result = (Number(delta[i]) + (Number(x) / Number(Kernels[i].L)) * (Number(delta[i + 1]) - Number(delta[i])) + (Number(Kernels[i].Q) * Number(Kernels[i].L) * Number(Kernels[i].L) * Number(x) * (1 - x / Number(Kernels[i].L))) / (2 * Number(Kernels[i].E) * Number(Kernels[i].A) * Number(Kernels[i].L))); 
    return result.toFixed(3);
}