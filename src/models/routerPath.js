export const ROUTE = {
  HOME: "/",
  CONTACT: "/contact",
  ABOUT: "/about",
  NATURAL: "/natural",
  PROFILE: "/profile",
  CREATE: "/create",

  DETAIL: "/detail/:id",
  EDIT: "/edit/:id",

  detail: (id) => `/detail/${id}`,
  edit: (id) => `/edit/${id}`,
};
