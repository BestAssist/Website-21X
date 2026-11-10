/**
 * HubSpot draws some forms (Contact Sales) inside an iframe, where the page's reskin.css can't
 * reach. This is added inside that iframe once the form is ready, so its button and links use the
 * 21X green like the rest of the page.
 */
export const RESKIN_HUBSPOT_IFRAME_CSS = `
.hs-button.primary,
input[type="submit"].hs-button {
  background: #009b49 !important;
  border-color: #009b49 !important;
  border-radius: 9999px !important;
  font-weight: 600 !important;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.hs-button.primary:hover,
input[type="submit"].hs-button:hover {
  background: #00843e !important;
  border-color: #00843e !important;
  box-shadow: 0 14px 28px -10px rgba(0, 155, 73, 0.6);
}
a {
  color: #009b49 !important;
}
.hs-input:focus {
  border-color: #009b49 !important;
  outline: none;
}
`;
