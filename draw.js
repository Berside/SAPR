export function drawGraph(xValues, yValues, canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    function drawAxes() {
        ctx.beginPath();
        ctx.moveTo(10, canvas.height - 150);
        ctx.lineTo(canvas.width - 10, canvas.height - 150);
        ctx.strokeStyle = 'white';
        ctx.stroke();

        let xLabel = '0';
        for (let i = 1; i < xValues.length; i++) {
            if (i % 2 === 0) {
                ctx.fillText(xLabel, canvas.width - 15, canvas.height - 125);
                xLabel = (parseInt(xLabel) + 1).toString();
            }
        }
        ctx.beginPath();
        ctx.moveTo(10, canvas.height - 50);
        ctx.lineTo(10, 10);
        ctx.strokeStyle = 'white';
        ctx.stroke();

        let yLabel = '0';
        for (let i = 1; i < yValues.length; i++) {
            if (i % 2 === 0) {
                ctx.fillText(yLabel, 5, canvas.height - yLabel * 5 - 45);
                yLabel = (parseInt(yLabel) + 1).toString();
            }
        }
    }

    drawAxes();

    const points = xValues.map((x, index) => ({x: x * 10, y: canvas.height - yValues[index] * 100}));
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.strokeStyle = 'red';
    ctx.stroke();
}
