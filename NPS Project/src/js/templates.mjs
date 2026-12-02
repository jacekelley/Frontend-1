import spritePath from "../images/sprite.symbol.svg";

export function parkInfoTemplate(info) {
  return `<a href="/" class="hero-banner__title">${info.name}</a>
    <p class="hero-banner__subtitle">
      <span>${info.designation}</span>
      <span>${info.states}</span>
    </p>`;
}

export function mediaCardTemplate(info) {
  return `<div class="media-card">
    <a href="${info.link}">
    <img src="${info.image}" alt="${info.name}" class="media-card__img">
    <h3 class="media-card__title">${info.name}</h3>
    </a>
   <p>${info.description}</p>
     </div>`;
}
function getMailingAddress(addresses) {
  const mailing = addresses.find((address) => address.type === "Mailing");
  return mailing;
}
function getVoicePhone(numbers) {
  const voice = numbers.find((number) => number.type === "Voice");
  return voice.phoneNumber;
}
export function footerTemplate(info) {
  const mailing = getMailingAddress(info.addresses);
  const voice = getVoicePhone(info.contacts.phoneNumbers);

  return `<section class="contact">
    <h3>Contact Info</h3>
    <h4>Mailing Address:</h4>
    <div><p>${mailing.line1}<p>
    <p>${mailing.city}, ${mailing.stateCode} ${mailing.postalCode}</p></div>
    <h4>Phone:</h4>
    <p>${voice}</p>
  </section>
    `;
}

export function alertTemplate(alert) {
  let alertType = "";
  // most of the alerts are one word and line up with the icons nicely. "Park Closure" is the exception
  switch (alert.category) {
    case "Park Closure":
      alertType = "closure";
      break;
    default:
      alertType = alert.category.toLowerCase();
  }
  return `<li class="alert">
  <svg class="icon" focusable="false" aria-hidden="true">
    <use xlink:href="${spritePath}#alert-${alertType}"></use>
  </svg>
  <div>
    <h3 class="alert-${alertType}">${alert.title}</h3>
    <p>${alert.description}</p>
  </div></li>`;
}

export function visitorCenterTemplate(center) {
  return `<li class="visitor-center">
  <h4><a href="visitor-center.html?id=${center.id}">${center.name}</a></h4>
  <p>${center.description}</p>
  <p>${center.directionsInfo}</p>
  </li>`;
}

export function activityListTemplate(activities) {
  return activities.map((activity) => `<li>${activity.name}</li>`).join("");
}

export function vcInfoTemplate(data) {
  const image = data.images[0];
  return `<figure>
    <img src="${image.url}" alt="${image.altText}" />
    <figcaption>${image.title} <span>${image.credit}</span></figcaption>
  </figure>
  <p>${data.description}</p>`;
}
export function listTemplate(data, contentTemplate) {
  const html = data.map(contentTemplate);
  return `<ul>${html.join("")}</ul>`;
}

export function vcImageTemplate(data) {
  return `<li><img src="${data.url}" alt="${data.altText}" /></li>`;
}

export function detailsTemplate({ id, icon, label, content }) {
  return `<details name="vc-details" id="${id}">
    <summary>
      <svg class="icon" role="presentation" focusable="false">
        <use xlink:href="${spritePath}#${icon}"></use>
      </svg>
      ${label}
    </summary>
    ${content}
  </details>`;
}

export function vcAmenityTemplate(data) {
  return `<li>${data}</li>`;
}

function vcAddressTemplate(address) {
  return `<section class="vc-addresses__${address.type.toLowerCase()}">
    <h3>${address.type} Address</h3>
    <address>
      ${address.line1}<br />
      ${address.city}, ${address.stateCode} ${address.postalCode}
    </address>
  </section>`;
}

export function vcAddressesTemplate(addresses) {
  return addresses.map(vcAddressTemplate).join("");
}

export function vcDirectionsTemplate(directions) {
  return `<p>${directions}</p>`;
}

export function vcContactsTemplate(contacts) {
  const email = contacts.emailAddresses[0];
  const phone = contacts.phoneNumbers[0];
  return `<section class="vc-contact__email">
    <h3>Email Address</h3>
    <a href="mailto:${email.emailAddress}">Send this visitor center an email</a>
  </section>
  <section class="vc-contact__phone">
    <h3>Phone numbers</h3>
    <a href="tel:${phone.phoneNumber}">${phone.phoneNumber}</a>
  </section>`;
}