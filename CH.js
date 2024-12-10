
export function createLineChart(virus, babux,labUX) {
    const ctxNx = document.createElement('canvas');
    document.querySelector('#fibka').appendChild(ctxNx);
    const ctxUx = document.createElement('canvas');
    document.querySelector('#fibka').appendChild(ctxUx);
    const ctxSx = document.createElement('canvas');
    document.querySelector('#fibka').appendChild(ctxSx);
    let ddataNx = [];
    let labNx = [];
    let ddataUx = [];
    let ddataSx = [];
    console.log(babux)
    const NUMBER_CFG = {count: virus.length, min: -10, max: 10};
    console.log(virus);
    for (let i = 0; i < virus.length; i++) {
        ddataNx.push(Number(virus[i].Nx));
        labNx.push(Number(virus[i].Point))
        ddataUx.push(Number(virus[i].Ux));
        ddataSx.push(Number(virus[i].SigmaX));
    }
    let lab = labNx;
    // removeDuplicates(labNx);
    console.log(ddataSx);
    console.log(labNx);
    new Chart(ctxNx, {
      type: 'scatter',
      data: {
        labels: lab,
        datasets: [{
            min: -10,
            max: 10,
            fill: true,
            data: ddataNx,
            showLine: true
        }]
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
                text: 'Nx'
              }
          },
      }
    });
    new Chart(ctxUx, {
        type: 'scatter',
        data: {
          labels: labUX,
          datasets: [{
            min: -10,
            max: 10,
            fill: true,
              data: babux,
              showLine: true
          }]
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
                text: 'Ux'
              }
          },
        }
      });
      new Chart(ctxSx, {
        type: 'scatter',
        data: {
          labels: lab,
          datasets: [{
            min: -10,
            max: 10,
                fill: true,
              data: ddataSx,
              showLine: true
          }]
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
                text: 'Sigx'
              }
          },
        }
      });
  }


  function removeDuplicatesAndIndices(arr1, arr2) {
    // Создаем Set из первого массива для быстрого определения уникальных элементов
    const uniqueElements = new Set(arr1);
    
    // Создаем новый массив с уникальными элементами
    const uniqueArr1 = Array.from(uniqueElements);
    
    // Создаем новый массив для результата второго массива
    const resultArr2 = [];
    
    // Инициализируем индекс для нового массива второго элемента
    let newIndex = 0;
    
    // Проходим по уникальным элементам первого массива
    uniqueArr1.forEach((element, index) => {
      // Добавляем элемент во второй массив результатов
      resultArr2[newIndex] = arr2[index];
      newIndex++;
    });
    
    // Возвращаем новый массив второго элемента
    return resultArr2;
  }