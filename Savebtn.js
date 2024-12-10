
import { createBlob, downloadAsFile} from "./utiels.js";
import { serializeState } from "./serialize.js";
export function SaveBtnb(Kernels, F, Fcheck) {
    document.getElementById("Save").addEventListener('click', () => {
        const serializedState = serializeState(Kernels, F, Fcheck);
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
}