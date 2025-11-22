function ButtonPress() {
  var day = document.getElementById("day").value
  var month = document.getElementById("month").value
  var year = document.getElementById("year").value

  var currentYear = new Date().getFullYear()

  console.log(currentYear)
  console.log(day, month, year)
}