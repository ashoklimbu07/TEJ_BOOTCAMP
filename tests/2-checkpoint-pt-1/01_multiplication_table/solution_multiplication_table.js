/* eslint-disable no-unused-vars */
const multiplicationTable=(row, column)=>{
    debugger;
    let result=[];
    for (let i=1;i<=row;i++){
        let row=[];
        for (j=1;j<=column;j++){
            let multiple=i*j;
            row.push(multiple);
        }
        result.push(row);
    }
    return result;
}
multiplicationTable(2,3);