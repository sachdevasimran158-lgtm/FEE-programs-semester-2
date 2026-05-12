let numbers=[10,5,25,8];
let max=numbers.reduce(function(a,b){
  return a>b?a:b;
});
console.log(max);