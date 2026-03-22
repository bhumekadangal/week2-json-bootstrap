const singers = [
  {
    name: "Taylor Swift",
    song: "Love Story",
    hometown: "USA",
    dob: "1989"
  },
  {
    name: "Arijit Singh",
    song: "Tum Hi Ho",
    hometown: "India",
    dob: "1987"
  },
  {
    name: "Adele",
    song: "Hello",
    hometown: "UK",
    dob: "1988"
  },
  {
    name: "Ed Sheeran",
    song: "Perfect",
    hometown: "UK",
    dob: "1991"
  }
];

window.onload = function () {
  let table = document.getElementById("tableBody");

  singers.forEach(function (s) {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.song}</td>
        <td>${s.hometown}</td>
        <td>${s.dob}</td>
      </tr>
    `;
  });
};