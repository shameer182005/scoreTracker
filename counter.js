
let homeScore = 0
let awayScore = 0

function addPoints(team,points){
    if(team === "home"){
        homeScore += points
        document.getElementById("home-score").textContent = homeScore
    }
    else{
        awayScore += points
        document.getElementById("away-score").textContent = awayScore
    }
}

