import robot from "../assets/robot.png";
import camera from "../assets/camera.png";
import blocks from "../assets/blocks.png";
import charts from "../assets/charts.png";
import microphone from "../assets/microphone.png";
import scales from "../assets/scales.png";
import { API_URL } from "../api";
// The pictures on the service cards, used in this order.
// To change a picture, replace the file in src/assets/images with one of the same name.
export const SERVICE_IMAGES = [robot, camera, blocks, charts, microphone, scales];

export function serviceImage(index) {
  return SERVICE_IMAGES[index % SERVICE_IMAGES.length];
}
// The service's own image from the library, or a default picture if it has none
export function imageForService(service, index) {
  if (service.image) {
    return API_URL + service.image.url;
  }
  return serviceImage(index);
}