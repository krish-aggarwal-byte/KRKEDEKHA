let tasks =[
    "do 20 pushups",
    "drink 5 ltr water",
    "study for 2 hrs",
    "eat 4 chcolates",
    "go for a mini trip",
    "sing a song",
    "do a mess to your x"
];
function generateTask(){
    let randomTask =
    tasks[Math.floor(Math.random()*tasks.length)];

    document.getElementById("task-box").innerText = randomTask;

}