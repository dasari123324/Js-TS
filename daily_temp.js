var dailyTemperatures = function(t) {

    let result = new Array(t.length).fill(0);

    for (let i = 0; i < t.length; i++) {

        for (let j = i + 1; j < t.length; j++) {

            if (t[j] > t[i]) {
                result[i] = j - i;
                break;
            }

        }

    }

    return result;
};

/*
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
https://leetcode.com/problems/daily-temperatures/description/
Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.
*/

// OR 

var dailyTemperatures = function(t) {

    let result = [];

    for (let i = 0; i < t.length; i++) {

        let days = 0;

        for (let j = i + 1; j < t.length; j++) {

            if (t[j] > t[i]) {
                days = j-i;
                break;
            }

        }

        result.push(days);

    }

    return result;
};


