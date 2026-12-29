// ლექციის მე-6 დავალება
let sum = 0;
let bigDay = 0;
let readDay = 0;

for(let day = 1; day <= 7; day++) {
     const pages = 10 + day;
     if(day === 4) {
        continue;
       } 
       sum += pages
       readDay = readDay + 1;
if(pages > 13){
    bigDay++
 }  
}
 console.log(sum );
 console.log(bigDay);
 console.log(readDay);

const average = sum / readDay;
console.log("Average:", average);


let bookPages = 0;
let bookDays = 0;
while (bookPages < 200){
    bookPages = bookPages + 15;
    bookDays = bookDays + 1;

}
console.log("Days to finish:", bookDays)