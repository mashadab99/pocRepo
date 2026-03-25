import { toast } from "react-toastify";
import { saveAs } from "file-saver";

const notify = (msg) => {
  toast.success(msg, {
    position: "bottom-right",
    autoClose: 2500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
  });
};

const saveFileHandler = (url) => {
  // e.preventDefault();
  saveAs(url, url);
  notify("Image Downloaded !");
};

export { notify, saveFileHandler };
