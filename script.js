function hisoblash(amal) {
      let a = document.getElementById("num1").value;
      let b = document.getElementById("num2").value;

      a = Number(a);
      b = Number(b);

      let res;

      if (amal == "yigindi") {
        res = a + b;
      } else if (amal == "ayirma") {
        res = a - b;
      } else if (amal == "kopaytma") {
        res = a * b;
      } else if (amal == "bolinma") {
        if (b == 0) {
          res = "0 ga bolib bolmaydi!";
        } else {
          res = a / b;
        }
      }

      document.getElementById("natija").innerHTML = "Result: " + res;


      
    }