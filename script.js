function ButtonPress() {
  var day = document.getElementById("day").value
  var month = document.getElementById("month").value
  var year = document.getElementById("year").value

  var currentYear = new Date().getFullYear()

  if (!(year >= currentYear)) {
    console.log("No go")
    var error = document.getElementById("error-year")
    error.style.display = "block"
    error.style.color = "hsl(0, 100%, 67%)"
  }

  if (!(month)) {
    var error = document.getElementById("error-month")
    error.style.display = "block"
    error.style.color = "hsl(0, 100%, 67%)"
  }

  if (!(day)) {
    var error = document.getElementById("error-day")
    error.style.display = "block"
    error.style.color = "hsl(0, 100%, 67%)"
  }


  console.log(currentYear)
  console.log(day, month, year)
}