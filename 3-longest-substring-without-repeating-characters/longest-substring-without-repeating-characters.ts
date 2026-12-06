function lengthOfLongestSubstring(s: string): number {
    let result : Record<string , number>={};
    let max = 0 ;
    let start = 0;
    for(let i = 0 ;i<s.length ;i++){
        if(s[i] in result && result[s[i]]>= start){
            start = result[s[i]]  +1
        }
        result[s[i]] =i

        let length = i - start +1;
        if(length > max) max = length;
    }
    return max
};