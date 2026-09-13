const Canvas = document.getElementById('Play')
const CanvasContext = Canvas.getContext('2d')

Canvas.width = window.innerWidth/2.5
Canvas.height = window.innerHeight/2

var Url = new URL(window.location.href);
var GetColor = Url.searchParams.get("color");

const drawRect = (x, y, w, h, color) => {
	CanvasContext.fillStyle = color
	CanvasContext.fillRect(x, y, w, h)
} 

const drawPoint = (x, y, r, color) => {
	CanvasContext.fillStyle = color
	CanvasContext.beginPath()
	CanvasContext.arc(x, y, r, 0,2 * Math.PI, false)
	CanvasContext.closePath()
	CanvasContext.fill()
}  

const drawCircle = (x, y, r, w, color) => {
	CanvasContext.strokeStyle = color
	CanvasContext.lineWidth = w
	CanvasContext.beginPath()
	CanvasContext.arc(x, y, r, 0,2 * Math.PI)
	CanvasContext.closePath()
	CanvasContext.stroke()
} 

const drawText = (text, x, y, color) => {
	CanvasContext.fillStyle = color
	CanvasContext.font = "50px sans-serif"
	CanvasContext.fillText(text, x, y)
} 

const drawBall = (x, y, r, color) => {
	CanvasContext.fillStyle = color
	CanvasContext.beginPath()
	CanvasContext.arc(x, y, r, 0,2 * Math.PI, false)
	CanvasContext.closePath()
	CanvasContext.fill()
} 

const Player = {
	x: 20,
	y: ((Canvas.height / 2) - 50),
	w: 10,
	h: 100,
	color : '#fff',
	score: 0	
}

const Computer = {
	x: Canvas.width - 30,
	y: ((Canvas.height / 2) - 50),
	w: 10,
	h: 100,
	color : '#fff',
	score: 0	
}

const Ball = {
	x: (Canvas.width / 2),
	y: (Canvas.height / 2),
	r: 13,
	color: '#fff',
	speed: 5,
	velocityX: 3,
	velocityY: 4,
	stop: true
}

const MovePlayer = (e) => {
	let rectPlayer = Canvas.getBoundingClientRect()
	Player.y = e.clientY - rectPlayer.top - Player.h/2
	Ball.stop = false
}

Canvas.addEventListener('mousemove', MovePlayer)
Canvas.addEventListener('touchmove', MovePlayer)

const Controller = (ControlBall, ControlPlayer) => {
	ControlBall.top = ControlBall.y - ControlBall.r
	ControlBall.bottom = ControlBall.y + ControlBall.r
	ControlBall.left = ControlBall.x - ControlBall.r
	ControlBall.right = ControlBall.x + ControlBall.r
	
	ControlPlayer.top = ControlPlayer.y
	ControlPlayer.bottom = ControlPlayer.y + ControlPlayer.h
	ControlPlayer.left = ControlPlayer.x
	ControlPlayer.right = ControlPlayer.x + ControlPlayer.w
	
	return(ControlBall.top < ControlPlayer.bottom && ControlBall.bottom > ControlPlayer.top && ControlBall.left < ControlPlayer.right && ControlBall.right > ControlPlayer.left)
}

const RestartGame = () => {
	Ball.x = Canvas.width / 2
	Ball.y = Canvas.height / 2
	
	Ball.speed = 5
	Ball.velocityX = 3
	Ball.velocityY = 4
	Ball.stop = true
}

const Update = () => {
	if(!Ball.stop){
		Ball.x += Ball.velocityX	
		Ball.y += Ball.velocityY
	}
	
	if((Ball.y + Ball.r > Canvas.height) || (Ball.y - Ball.r < 0))
		Ball.velocityY = -Ball.velocityY
	
	let ComputerLevel = 0.1
	Computer.y += (Ball.y - (Computer.y + Computer.h / 2)) * ComputerLevel
	
	let UserPlayer = (Ball.x < Canvas.width / 2) ? Player : Computer
	if(Controller(Ball,UserPlayer)){
		let intersectY = Ball.y - (UserPlayer.y + UserPlayer.h / 2)
		intersectY /= UserPlayer.h / 2
		
		let maxBounceRate = Math.PI / 3
		let bounceAngle = intersectY * maxBounceRate
		
		let direction = (Ball.x < Canvas.width / 2) ? 1 : -1
		
		Ball.velocityX = direction * Ball.speed * Math.cos(bounceAngle)
		Ball.velocityY = Ball.speed * Math.sin(bounceAngle)
		
		Ball.speed += 1
	}
	
	if(Ball.x > Canvas.width){
		Player.score++
		RestartGame()
	}
	else if(Ball.x < 0){
		Computer.score++
		RestartGame()
	}
}

const RenderGame = () => {
		
	drawRect(0, 0, Canvas.width, Canvas.height, '#'+GetColor)	
	drawRect(((Canvas.width / 2) - 2), 0 ,4, Canvas.height, '#fff')
	drawPoint((Canvas.width / 2), (Canvas.height / 2), 8, '#fff')
	drawCircle((Canvas.width / 2), (Canvas.height / 2), 50, 4, '#fff')
	drawText(Player.score, (Canvas.width / 4), 100, '#fff')
	drawText(Computer.score, (3 * (Canvas.width / 4)), 100, '#fff')
	
	drawRect(Player.x, Player.y, Player.w, Player.h, 10, Player.color)
	drawRect(Computer.x, Computer.y, Computer.w, Computer.h, 10, Computer.color)
	drawBall(Ball.x, Ball.y, Ball.r, Ball.color)
}

const PlayGame = () => {
	Update()
	RenderGame()	
}

const fps = 60
setInterval(PlayGame, (1000 / fps))