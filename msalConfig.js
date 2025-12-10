export const msalConfig = {
  auth: {
    clientId: "43d5320c-a26a-4671-bb11-3a896bf091fd",
    authority: "https://login.microsoftonline.com/eda0f53c-41c2-453e-b77e-0b46eae1264c",
    redirectUri: "https://192.168.0.180:3000/", // or your production domain
  },
  cache: {
    cacheLocation: "localStorage", // or sessionStorage
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ["User.Read", "Mail.Read", "Mail.Send"], // or other Microsoft Graph scopes
};
