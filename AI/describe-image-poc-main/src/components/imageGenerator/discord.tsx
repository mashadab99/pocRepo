import React, { useState, useEffect } from "react";
import { Input, Button } from "antd";
import { Imagine } from "../request";
import { MJMessage } from "midjourney";
import { Message } from "../interfaces/message";
import { ToastContainer } from "react-toastify";
import MidJourney from "./midjourney";
import OpenAI from "./openAI";
import { notify, saveFileHandler } from "../../utils/helperFuntion";
import ImageBox from "./imageBox";

import {
  InteractionStatus,
  InteractionRequiredAuthError,
} from "@azure/msal-browser";
import { callMsGraph } from "../../utils/MsGraphApiCall";
import "react-toastify/dist/ReactToastify.css";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../../authConfig";

const { TextArea } = Input;

const Index: React.FC = () => {
  const { instance, inProgress } = useMsal();
  const [inputValue, setInputValue] = useState("");
  const [inputDisable, setInputDisable] = useState(false);
  const [upload, setUpload] = useState(true);
  const [timer, setTimer] = useState(false);
  const [module, setModule] = useState("Module1");
  const [size, setSize] = useState("256x256");
  const [generatedImage, setGeneratedImage] = useState(undefined);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userData, setUserData] = useState("");

  const [active1, setActive1] = useState("active");
  const [active2, setActive2] = useState("");
  const [active3, setActive3] = useState("");

  useEffect(() => {}, [upload]);

  const delayHandler = () => {
    fetch(
      "https://document-upload.turbineproject.in/document-upload-core/v1/ingest/image-prompt",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          textPrompt: inputValue.trim(),
          userId: userData,
          imageSource: "MIDJOURNEY",
        }),
      }
    )
      .then((res) => {
        refreshTokenHandler();
        return res.json();
      })
      .catch((err) => console.log(err));
  };
  const handleMessageSend = async () => {
    let newMessage: Message = {
      text: inputValue.trim(),
      hasTag: false,
      progress: "waiting start",
      img: "data:image/png;base64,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",
    };

    if (newMessage.text) {
      const oldMessages = messages;
      setInputDisable(true);
      setMessages([...oldMessages, newMessage]);
      let response = await Imagine(
        JSON.stringify({ prompt: newMessage.text }),
        (data: MJMessage) => {
          console.log(data);
          uploadHandler(data);
          newMessage.img = data.uri;
          if (data.id) {
            newMessage.hasTag = true;
          }
          newMessage.msgHash = data.hash;
          newMessage.msgID = data.id;
          newMessage.progress = data.progress;
          newMessage.content = data.content;
          setMessages([...oldMessages, newMessage]);
        }
      );
      setInputValue("");
      setInputDisable(false);
    }
  };
  const uploadHandler = (data: MJMessage) => {
    if (data.uri.includes(".png")) {
      saveFileHandler(data?.uri);
      fetch(
        "https://document-upload.turbineproject.in/document-upload-core/v1/upload/textImage",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            requestImageUrl: data?.uri,
            userId: userData,
            textPrompt: inputValue,
            imageType: "SPLIT4",
          }),
        }
      ).then((res) => {
        notify("Image Upload Successful!");
        setUpload(!upload);
        return res.json();
      });
    }
  };
  const refreshTokenHandler = () => {
    setTimer(true);
  };
  let moduleHandler = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setModule(e?.target?.value);
  };
  async function ImageHandler() {
    setGeneratedImage(undefined);
    setLoading(true);
    await fetch("/api/imageGenerator", {
      method: "POST",
      body: JSON.stringify({
        prompt: inputValue,
        size: size,
      }),
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setGeneratedImage(data.imageData);
        setLoading(false);
        s3UploadHandler(data.imageData);
      });
  }
  const s3UploadHandler = (imgUrl: any) => {
    fetch(
      "https://document-upload.turbineproject.in/document-upload-core/v1/upload/textImage",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requestImageUrl: imgUrl,
          userId: userData,
          textPrompt: inputValue,
          imageSize: size,
          imageSource: "OPENAI",
        }),
      }
    )
      .then((res) => {
        notify("Image Upload Successful!");
        setUpload(!upload);
        return res.json();
      })
      .catch((e) => console.log(e));
  };
  const selectSizeHandler = (val: React.SetStateAction<string>) => {
    setSize(val);
    if (val === "256x256") {
      setActive1("active");
      setActive2("");
      setActive3("");
    } else if (val === "512x512") {
      setActive1("");
      setActive2("active");
      setActive3("");
    } else {
      setActive1("");
      setActive2("");
      setActive3("active");
    }
  };

  useEffect(() => {
    userHandler();
  }, [userData]);

  const userHandler = () => {
    if (!userData && inProgress === InteractionStatus.None) {
      callMsGraph()
        .then((response) => {
          console.log(response.mail);
          setUserData(response.mail);
        })
        .catch((e) => {
          console.log("some error occured");
          if (e instanceof InteractionRequiredAuthError) {
            instance.acquireTokenRedirect({
              ...loginRequest,
              account: instance.getActiveAccount(),
            });
          }
        });
    }
  };

  return (
    <>
      <main className="container-fluid">
        <div className="mainContainer">
          <div className="leftPanel">
            <div className="moduleBox">
              <select
                className="form-control"
                onChange={(e) => moduleHandler(e)}
              >
                <option value="Module1">Module 1</option>
                <option value="Module2">Module 2</option>
              </select>
            </div>
            <div className="tabsSec">
              <div className="tab-content">
                <div className="form-group">
                  <TextArea
                    className="form-control"
                    disabled={inputDisable}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.shiftKey) {
                        setInputValue(`${inputValue}\n`);
                        e.preventDefault();
                      } else if (e.key === "Enter") {
                        handleMessageSend();
                        e.preventDefault();
                      }
                    }}
                    placeholder="Start typing your main idea..."
                  />
                </div>
                {module === "Module2" ? (
                  <div className="sizeBox d-flex">
                    <label htmlFor="size">Image Size</label>
                    <button
                      className={"btn btn-outline-light" + " " + active1}
                      onClick={() => selectSizeHandler("256x256")}
                    >
                      256x256
                    </button>
                    <button
                      className={"btn btn-outline-light" + " " + active2}
                      onClick={() => selectSizeHandler("512x512")}
                    >
                      512x512
                    </button>
                    <button
                      className={"btn btn-outline-light" + " " + active3}
                      onClick={() => selectSizeHandler("1024x1024")}
                    >
                      1024x1024
                    </button>
                  </div>
                ) : (
                  ""
                )}
                <ImageBox
                  generatedImage={generatedImage}
                  loading={loading}
                  timer={timer}
                  uploadRefresh={setUpload}
                  uploadState={upload}
                  module={module}
                  setInputDisable={setInputDisable}
                  messages={messages}
                  setMessages={setMessages}
                />
              </div>
            </div>
            <div className="btnFixed d-flex">
              <Button
                className="btn btn-primary"
                onClick={module === "Module1" ? delayHandler : ImageHandler}
                loading={inputDisable}
                title="Send"
                disabled={timer ? true : false}
              >
                generate
              </Button>
            </div>
          </div>

          <div className="rightPanel">
            <h4>Generated Images</h4>
            {module === "Module1" ? (
              <MidJourney uploadState={upload} userData={userData} />
            ) : (
              <OpenAI uploadState={upload} userData={userData} />
            )}
          </div>
        </div>
      </main>
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        theme="dark"
      />
    </>
  );
};

export default Index;
