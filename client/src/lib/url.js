export const withHttps = (url) => (!url || /^https?:\/\//i.test(url) ? url : `https://${url}`);
