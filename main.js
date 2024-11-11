// first declare the function and call the function onclick the button
// get the the id for input field
// get the the value to the input field
// convert the number string to floating number
// calculate the input data
// show the data to the ui

function tringleCalculate() {
  // base
  //   const tringleBase = document.getElementById('base');
  //   const inputBaseFieldString = tringleBase.value;
  //   const inputBaseFloatingNumber = parseFloat(inputBaseFieldString);
  //   console.log(inputBaseFloatingNumber);

  const tringleBase = inputFieldFunction("base");

  //   base height
  //   const tringleBaseHeight = document.getElementById("base-height");
  //   const inputBaseHeightString = tringleBaseHeight.value;
  //   const inputBaseheHeightFloatingNumber = parseFloat(inputBaseHeightString);

  //   console.log(inputBaseheHeightFloatingNumber);

  const tringleBaseHeight = inputFieldFunction("base-height");

  //   caculate the data
  const area = 0.5 * tringleBase * tringleBaseHeight;

  //   show the data to the ui
  const tringleDataShow = document.getElementById("tringle-data");
  tringleDataShow.innerText = area;
}

function ractringleCalculate() {
  //   const ractringleWidth = document.getElementById("rectangle-width");
  //   const inputWidthString = ractringleWidth.value;
  //   const inputWidthFloating = parseFloat(inputWidthString);

  const ractringleWidth = inputFieldFunction("rectangle-width");

  //   length

  //   const rectangleLength = document.getElementById("rectangle-length");

  //   const rectangleLengthString = rectangleLength.value;
  //   const rectangleLengthFloat = parseFloat(rectangleLengthString);

  const rectangleLength = inputFieldFunction("rectangle-length");

  //   calculate

  const area = ractringleWidth * rectangleLength;

  //   data show
  const ractringleDataShow = document.getElementById("ractringle-data");
  ractringleDataShow.innerText = area;
}
// common function re use
function inputFieldFunction(inputFieldId) {
  const getInputString = document.getElementById(inputFieldId);
  const inputValue = getInputString.value;
  const inputFloat = parseFloat(inputValue);
  return inputFloat;
}
