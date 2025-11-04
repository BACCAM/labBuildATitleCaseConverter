function titleCase(str) {
    let i = 0;
    let title = "";
    str = str.toLowerCase();
    for(let char of str){
      if(i === 0) {
        char = char.toUpperCase();
      }else {
        if(str.at(i-1) === " ") {
          char = char.toUpperCase();
        }
      }
      title+= char;
      i++;
    }
    return title;
  }
  
  console.log(titleCase("I like to code"));// results: I Like To Code