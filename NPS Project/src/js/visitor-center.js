import "../css/style.css";
import "../css/visitor-center.css";
import { getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import {
  vcInfoTemplate,
  listTemplate,
  vcImageTemplate,
  vcAmenityTemplate,
  detailsTemplate,
  vcAddressesTemplate,
  vcDirectionsTemplate,
  vcContactsTemplate
} from "./templates.mjs";

function getParam(param) {
  const search = location.search;
  const params = new URLSearchParams(search);
  return params.get(param);
}

function setVcTitle(data) {
  document.querySelector(".vc-name__text").textContent = data.name;
  document.title = data.name;
}

function setVcInfo(data) {
  document.querySelector(".vc-info").innerHTML = vcInfoTemplate(data);
}

function setVcDetails(data) {
  const html = [
    detailsTemplate({
      id: "vcAddresses",
      icon: "heading-icon_map-pin",
      label: "Addresses",
      content: vcAddressesTemplate(data.addresses)
    }),
    detailsTemplate({
      id: "vcDirections",
      icon: "directions",
      label: "Directions",
      content: vcDirectionsTemplate(data.directionsInfo)
    }),
    detailsTemplate({
      id: "vcAmenities",
      icon: "heading-icon_info",
      label: "Amenities",
      content: listTemplate(data.amenities, vcAmenityTemplate)
    }),
    detailsTemplate({
      id: "vcContact",
      icon: "phone",
      label: "Contact Information",
      content: vcContactsTemplate(data.contacts)
    })
  ].join("");
  document.querySelector(".vc-details-list").innerHTML = html;
}

function setVcGallery(data) {
  const galleryHTML = listTemplate(data.images, vcImageTemplate);
  document
    .querySelector(".vc-gallery")
    .insertAdjacentHTML("beforeend", galleryHTML);
}

async function init() {
  const parkData = await getParkData();
  setHeaderFooter(parkData);
  const id = getParam("id");
  const center = await getParkVisitorCenterDetails(id);
  setVcTitle(center);
  setVcInfo(center);
  setVcDetails(center);
  setVcGallery(center);
}

init();