var inputBox = document.getElementById('myInput');
var heading = document.getElementById('myHeading');

inputBox.onmouseover = function() {
    heading.style.display = 'block';
}

inputBox.onmouseout = function() {
    heading.style.display = 'none';
}