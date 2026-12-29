const MODEL_URL = "https://teachablemachine.withgoogle.com/models/5ttA0s7p7/";

let classifier;
let video;
let label = "Loading...";
let confidence = 0;

function preload() {
  classifier = ml5.imageClassifier(MODEL_URL + "model.json");
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  classifyVideo();
}

function classifyVideo() {
  classifier.classify(video, gotResult);
}

function draw() {
  background(0);
  image(video, 0, 0);

  fill(255);
  textSize(28);
  textAlign(CENTER, BOTTOM);
  text(`${label} (${nf(confidence * 100, 1, 1)}%)`, width / 2, height - 20);
}

function gotResult(results, error) {
  if (error) {
    console.error(error);
    return;
  }
  const top = Array.isArray(results) ? results[0] : results;
  label = top.label;
  confidence = top.confidence ?? top.confidenceScore ?? 0;
  classifyVideo();
}