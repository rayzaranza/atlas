import "pingo-ui/styles.css";
import "./styles.css";

function getToken(variable: string): string {
  const style = getComputedStyle(document.body);
  return style.getPropertyValue(`--${variable}`);
}

const canvasElement = document.getElementById("canvas");

if (!canvasElement) {
  throw new Error("Canvas element not found");
}

const canvas = canvasElement as HTMLCanvasElement;

const width = canvas.clientWidth;
const height = canvas.clientHeight;

canvas.width = width;
canvas.height = height;

const context = canvas.getContext("2d");
const position = { x: 600, y: 400 };

function draw(_currentTime: DOMHighResTimeStamp) {
  if (!context) {
    throw new Error("Canvas context not found");
  }
  context.clearRect(0, 0, width, height);
  context.fillStyle = getToken("color-blue-400");
  context.fillRect(position.x, position.y, 50, 50);
  window.requestAnimationFrame(draw);
}

window.requestAnimationFrame(draw);
