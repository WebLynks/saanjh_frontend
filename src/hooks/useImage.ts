import images from "../assets/images";

type UseImageReturn = {
  loading: boolean;
  error: Error | null;
  image: string | undefined;
};

// The addresses are known at build time, so the photo is requested on the first render.
const useImage = (fileName: string): UseImageReturn => {
  const image = images[fileName];

  return {
    loading: false,
    error: image ? null : new Error("Image not found"),
    image,
  };
};

export default useImage;
