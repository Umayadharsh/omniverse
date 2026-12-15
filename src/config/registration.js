// Authoritative Google Form registration links per dimension.
// Fusionverse (AlterEgo cosplay & AdVenture adzap) maps to the "ENTERTAINVERSE" registration form.

export const REGISTRATION_NOTICE =
  'Please select the correct registration form for the event you want to participate in.';

export const DIMENSION_FORMS = {
  innovaverse:
    'https://docs.google.com/forms/d/e/1FAIpQLSdMV0PHDq5mc6RiqWQb-an6m0tg740VS2WYBJoz3_7oiQjfJw/viewform',
  technoverse:
    'https://docs.google.com/forms/d/e/1FAIpQLScbYgcEN9nuYh9P279flIqq8Pxi_OYj4sjDJxISp1UEHRH7MA/viewform',
  cogniverse:
    'https://docs.google.com/forms/d/e/1FAIpQLScwdwVuShukpn-Aq4jiL7gyMJur7Red_sJkPvy1PeokSVpxvA/viewform',
  creativerse:
    'https://docs.google.com/forms/d/e/1FAIpQLSeArphexss7RuNPqZp_mCdljVOFhFAz7sqvpjFCnd1HfJJpvQ/viewform',
  gameverse:
    'https://docs.google.com/forms/d/e/1FAIpQLSfMnhLygPIMpbEJA6OvkOiOP1q9xGcugg1TuCPyTpiZch6NFQ/viewform',
  fusionverse:
    'https://docs.google.com/forms/d/e/1FAIpQLSfGvpWXeh2mrRQmd4iExnkLW5CjRsJHYOnjnIVY80_QvWHFYw/viewform',
  brandverse:
    'https://docs.google.com/forms/d/e/1FAIpQLSc9I80vDv8xsDvtwDH4nTeLNtBjBNURNkdoRzBOG1hIGOUb5A/viewform',
};

export function getRegistrationUrl(dimensionId) {
  if (!dimensionId) return null;
  const key = String(dimensionId).trim().toLowerCase();
  if (key === 'entertainverse') return DIMENSION_FORMS.fusionverse;
  return DIMENSION_FORMS[key] || null;
}
