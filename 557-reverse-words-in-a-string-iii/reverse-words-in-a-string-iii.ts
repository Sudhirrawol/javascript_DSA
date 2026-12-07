function reverseWords(s: string): string {
    let words = s.split(" ");
    let result = []
    for(let i = 0 ;i<words.length ; i++){
        let rev = '';
        for(let j = words[i].length-1 ; j>=0 ; j-- ){
            rev+=words[i][j]
        }
        result.push(rev)
    }
    return result.join(" ")
};