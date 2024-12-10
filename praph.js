
export function createLine(virus) {
    const ctxNx = document.createElement('canvas');
    document.querySelector('#fibka').appendChild(ctxNx);
    let ddataNx = [];
    let labNx = [];
    let ddataUx = [];
    let ddataSx = [];
    const NUMBER_CFG = {count: virus.length, min: -10, max: 10};
    console.log(virus);
    for (let i = 0; i < virus.length; i++) {
        ddataNx.push(Number(virus[i].Nx));
        labNx.push(Number(virus[i].Point))
        ddataUx.push(Number(virus[i].Ux));
        ddataSx.push(Number(virus[i].SigmaX));
    }
    let lab = removeDuplicates(labNx);
    console.log(labNx);
    new Chart(ctxNx, {
      type: 'line',
      data: {
        labels: lab,
        datasets: [
            {
                label: "Nx",
                data: ddataNx
            },
            {
                label: "Ux",
                data: ddataUx
            },
            {
                label: "Sx",
                data: ddataSx
            },


        ]
      },
      options: {
        scales: {
          x: {
            title: {
              display: true,
              text: 'X Axis'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Y Axis'
            }
          }
        },
        plugins: {
            legend: {
              display: false
            },
            title: {
                display: true,
                text: 'bab'
              }
          },
      }
    });

  }


  function removeDuplicates(arr) {
    return [...new Set(arr)];
  }