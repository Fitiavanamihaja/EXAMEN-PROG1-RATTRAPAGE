function findOdd (arr){
    for(let i = 0 ; i < arr.length ; i++){
        let count = 0;
        for (let j = 0 ; j < arr.length ; j++){
            if (arr[j] === arr[i]) {
                count++;
            }
        }
        if (count % 2 !==0){
            return arr[i];
        }
    }
};

console.log(findOdd([7]))
console.log(findOdd([0]))
console.log(findOdd([1,1,2]))
console.log(findOdd([0,1,0,1,0]))