document.getElementById("pdf").addEventListener('click', () => {
    var element = document.querySelector('#py');
    html2pdf().from(element).save();
});
