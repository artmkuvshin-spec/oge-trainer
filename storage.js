// @ts-nocheck

let stats = JSON.parse(
    localStorage.getItem("stats")
) || {

    studied: 0,

    correct: 0,

    xp: 0,

    level: 1,

    streak: 0

};



function saveStats(){

    localStorage.setItem(
        "stats",
        JSON.stringify(stats)
    );

}




function addXP(amount){


    stats.xp += amount;



    let newLevel =
        Math.floor(stats.xp / 100) + 1;



    if(newLevel > stats.level){

        stats.level = newLevel;

    }



    saveStats();

}