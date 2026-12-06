function isAnagram(s: string, t: string): boolean {
    let result :Record<string,number>={};
  if(s.length !== t.length){
    return false
  }
    for(let str of s){
        if(str in result){
            result[str]+=1
        }else{
            result[str]=1
        }

    }

    for(let str of t){
        if(!result[str]){
            return false
        }else{
            result[str] -= 1
        }
    }
    return true
};