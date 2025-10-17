export default function galleryColor(id) {
  let color = "linear-gradient(45deg, #FF00FF, #FF4DA6)";

  switch (id) {
    case 1:
      color = "linear-gradient(45deg, #FF0000, #FF512F)";
      break;
    case 2:
      color = "linear-gradient(45deg, #FFA500, #FFCC33)";
      break;
    case 3:
      color = "linear-gradient(45deg, #FFFF00, #FFF200)";
      break;
    case 4:
      color = "linear-gradient(45deg, #00FF00, #00C853)";
      break;
    case 5:
      color = "linear-gradient(45deg, #0000FF, #4A90E2)";
      break;
    case 6:
      color = "linear-gradient(45deg, #800080, #BA68C8)";
      break;
    default:
      break;
  }
  return color;
};