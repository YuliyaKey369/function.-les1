function getArrayParams(...arr) {
    let min = arr[0];
    let max = arr[0];
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        
        if (num < min) {
            min = num;
        }
        
        if (num > max) {
            max = num;
        }
        
        sum += num;
    }

    let avg = sum / arr.length;
    
    avg = Number(avg.toFixed(2));

    return { min: min, max: max, avg: avg };
}
