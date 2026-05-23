let timer;

function Change(time) {

  if (time === 'ON') {

    let r = parseInt(document.getElementById('red').value);
    let g = parseInt(document.getElementById('green').value);
    let b = parseInt(document.getElementById('blue').value);
    let increment = parseInt(document.getElementById('incre').value);

    // prevent multiple intervals
    clearInterval(timer);

    timer = setInterval(function () {

      r = r + increment;
      g = g + increment;
      b = b + increment;

      if (r > 255) r = 0;
      if (g > 255) g = 0;
      if (b > 255) b = 0;

      document.getElementById('color-box').style.backgroundColor =
        `rgb(${r}, ${g}, ${b})`;

    }, 250);

  }

  else if (time === 'OFF') {
    clearInterval(timer);
  }
}


