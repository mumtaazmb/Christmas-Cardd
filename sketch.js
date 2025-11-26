function setup(){
    createCanvas (600,400);

}

function draw(){
    background(25,25,112)
    fill(15,22,88)
    rect(0,250,600,250)
    fill(0,51,51)
    tree()
    fill(255)
    circle(500,250,50)
    ornament()
   
    

}

function tree(){
     noStroke()
    circle(60,220,100)
    circle(100,170,100)
    circle(140,220,100)
    fill(51,25,0)
    rect(80,250,30,200)
    fill(255,255,0)
    circle(100,120,20)
    
}

let x = 50
function ornament(){
    for (let x = 50; x <= 140 ; x += 50 )
        frameRate(10)
        fill(random(255),random(255),random(255))
        circle(random(60,150),random(170,250),15)
        circle(random(60,150),random(170,250),15)
        circle(random(60,150),random(170,250),15)
        
        x = x + 10
        
        

}

function snowman(){
    fill(255)
    circle(500,250,50)
}