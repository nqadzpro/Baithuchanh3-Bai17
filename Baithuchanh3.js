function Circle(x, y , radius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
}
function getRamdomHex() {
    return Math.floor(Math.random()*255);
}
function getRamdomColor() {
    var red = getRamdomHex();
    var blue = getRamdomHex();
    var green = getRamdomHex();
        return "rgb(" + red + "," + blue + "," + green + ")";
}
var circles = [];
function createCircle() {
    var ctx = document.getElementById("myCanvas").getContext("2d");
    var radius = Math.floor(Math.random() * 80);
    var x = Math.random() * window.innerWidth;
    var y = Math.random() * window.innerHeight;
    var dx = 2;
    var dy = 2;
    var circle = new Circle(x, y, radius, dx, dy);
    circles.push(circle);
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fillStyle = getRamdomColor();
    ctx.fill();
}
function createMultipleCircle() {
    for (var i = 0; i<30; i++) {
        createCircle();
    }
}
function animate() {
    var canvas = document.getElementById("myCanvas");
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i=0; i<circles.length; i++) {
        circles[i].x += circles[i].dx;
        circles[i].dy += circles[i].dy;
        if (circles[i].x + circles[i].radius > canvas.width ||
            circles[i].x - circles[i].radius < 0
        ) {
            circles[i].dx = -circles[i].dx;
        }
        if (circles[i].y + circles[i].radius > canvas.height ||
            circles[i].y - circles[i].radius < canvas.height
        ) {
            circles[i].dy = -circles[i].dy;
        }
        ctx.beginPath();
        ctx.arc(
        circles[i].x,
        circles[i].y,
        circles[i].radius,
        0,
        2 * Math.PI
        );
        ctx.fill();
    }
    console.log(circles[0].x);
    requestAnimationFrame(animate);
}
createMultipleCircle();
animate();