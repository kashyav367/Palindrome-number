function isPalindrome(x){

   let xCopy = x;
   let rev = 0;
 
   while(x>0){
      
    let rem = x % 10;
    rev = (10*rev)+rem;
    x = Math.floor(x/10)

   }

//    if(rev === xCopy){
//     return true;
//    }
//    else{
//     return false;
//    }

    return rev === xCopy;
};

let x = 121;
let result = isPalindrome(x);
console.log(result);