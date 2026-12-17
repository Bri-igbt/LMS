import ImageKit from "imagekit";

const getEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
};

const imagekit = new ImageKit({
  publicKey: getEnv("IMAGEKIT_PUBLIC_KEY"),
  privateKey: getEnv("IMAGEKIT_PRIVATE_KEY"),
  urlEndpoint: getEnv("IMAGEKIT_URL_ENDPOINT"),
});

export default imagekit;
