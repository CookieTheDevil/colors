const colorColumns = [
  [
    "white",
    "whitesmoke",
    "snow",
    "seashell",
    "linen",
    "oldlace",
    "floralwhite",
    "cornsilk",
    "ivory",
    "beige",
    "lightyellow",
    "lightgoldenrodyellow",
    "honeydew",
    "mintcream",
    "azure",
    "lightcyan",
    "aliceblue",
    "ghostwhite",
    "lavender",
    "lavenderblush"
  ],
  [
    "gainsboro",
    "lightgray",
    "mistyrose",
    "peachpuff",
    "bisque",
    "antiquewhite",
    "navajowhite",
    "blanchedalmond",
    "papayawhip",
    "moccasin",
    "wheat",
    "lemonchiffon",
    "palegoldenrod",
    "palegreen",
    "aquamarine",
    "paleturquoise",
    "powderblue",
    "lightblue",
    "pink",
    "lightpink"
  ],
  [
    "silver",
    "lightcoral",
    "salmon",
    "tomato",
    "darksalmon",
    "coral",
    "lightsalmon",
    "sandybrown",
    "burlywood",
    "tan",
    "khaki",
    "greenyellow",
    "lightgreen",
    "skyblue",
    "lightskyblue",
    "lightsteelblue",
    "thistle",
    "plum",
    "violet",
    "hotpink"
  ],
  [
    "darkgray",
    "rosybrown",
    "orangered",
    "darkorange",
    "orange",
    "gold",
    "darkkhaki",
    "yellow",
    "yellowgreen",
    "chartreuse",
    "lawngreen",
    "darkseagreen",
    "mediumaquamarine",
    "turquoise",
    "mediumturquoise",
    "cornflowerblue",
    "mediumslateblue",
    "mediumpurple",
    "orchid",
    "palevioletred"
  ],
  [
    "gray",
    "indianred",
    "chocolate",
    "peru",
    "goldenrod",
    "limegreen",
    "lime",
    "mediumseagreen",
    "springgreen",
    "mediumspringgreen",
    "aqua",
    "cyan",
    "cadetblue",
    "dodgerblue",
    "lightslategray",
    "slategray",
    "royalblue",
    "slateblue",
    "mediumorchid",
    "deeppink"
  ],
  [
    "dimgray",
    "red",
    "brown",
    "firebrick",
    "sienna",
    "saddlebrown",
    "darkgoldenrod",
    "olivedrab",
    "seagreen",
    "lightseagreen",
    "darkturquoise",
    "deepskyblue",
    "steelblue",
    "blue",
    "blueviolet",
    "darkorchid",
    "darkviolet",
    "magenta",
    "mediumvioletred",
    "crimson"
  ],
  [
    "black",
    "maroon",
    "darkred",
    "olive",
    "darkolivegreen",
    "darkgreen",
    "green",
    "forestgreen",
    "darkslategray",
    "teal",
    "darkcyan",
    "midnightblue",
    "navy",
    "darkblue",
    "mediumblue",
    "darkslateblue",
    "rebeccapurple",
    "indigo",
    "purple",
    "darkmagenta"
  ]
];

const colorGrid = document.getElementById("color-grid");
const mainObject = document.getElementById("main-object");

for (const group of colorColumns) {
  const column = document.createElement("div");
  column.className = "color-column";

  for (const color of group) {
    const button = document.createElement("button");

    button.className = "color-box";
    button.type = "button";
    button.dataset.color = color;
    button.textContent = color.toUpperCase();
    button.style.backgroundColor = color;
    button.setAttribute("aria-pressed", "false");

    column.appendChild(button);
  }

  colorGrid.appendChild(column);
}

function selectColor(button) {
  const previousButton = colorGrid.querySelector(".color-box.selected");

  if (previousButton) {
    previousButton.classList.remove("selected");
    previousButton.setAttribute("aria-pressed", "false");
  }

  button.classList.add("selected");
  button.setAttribute("aria-pressed", "true");

  mainObject.style.backgroundColor = button.dataset.color;
}

colorGrid.addEventListener("click", (event) => {
  const selectedButton = event.target.closest(".color-box");

  if (!selectedButton || !colorGrid.contains(selectedButton)) {
    return;
  }

  selectColor(selectedButton);
});

// Select a random color button on page load
const colorButtons = colorGrid.querySelectorAll(".color-box");

const randomIndex = Math.floor(Math.random() * colorButtons.length);
const randomButton = colorButtons[randomIndex];

selectColor(randomButton);