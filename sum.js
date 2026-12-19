let num=153
let sum=0
let rem=0
let temp=num
while(num !=0){
   rem =num % 10;
  sum = sum + rem*rem*rem
  num = Math.floor(num /10)
}
if (sum == temp){
    console.log("armstrong number")
}
else{
    console.log("not armstrong number")
}