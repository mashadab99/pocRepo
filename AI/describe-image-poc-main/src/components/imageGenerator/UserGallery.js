import { useState, useEffect } from "react";
import Image from "next/image";
import SearchGallery from "./searchGallery";
import { saveFileHandler } from "../../utils/helperFuntion";
import DownloadIcon from "../../../public/images/icon.jpg";

const UserGallery = ({ uploadState, userData }) => {
  const [bucketImg, setBucketImg] = useState("");
  const [upload, setUpload] = useState(true);
  const [search, setSearch] = useState("");
  const [pageNo, setPageNo] = useState(1);

  useEffect(() => {
    userDataHandler();
  }, [upload, uploadState, pageNo]);

  const loadMore = () => {
    setPageNo(pageNo + 1);
  };

  const userDataHandler = (search, searchFlag, pageSize) => {
    fetch(
      "https://textimage-elk.turbineproject.in/textimage-elk/v2/texttoimage/read/search",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({
          pageNo: pageSize ? pageSize : pageNo,
          pageSize: 50,
          imageSources: ["MIDJOURNEY", "OPENAI"],
          userId: userData,
          q: search,
        }),
      }
    )
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        searchFlag === true
          ? setBucketImg(data?.data?.textGeneratedImages)
          : setBucketImg(() => [
              ...bucketImg,
              ...data?.data?.textGeneratedImages,
            ]);
      })
      .catch((err) => console.log(err));
  };
  return (
    <>
      <SearchGallery
        setSearch={setSearch}
        search={search}
        userDataHandler={userDataHandler}
      />
      <div className="imgListBox">
        {bucketImg && bucketImg.length > 0 ? (
          bucketImg.map((elem, index) => {
            return (
              <div className="col-3" key={index}>
                <div className="imgBox">
                  <img src={elem.imageUrl} width={254} height={254} alt="" />
                  <div className="hoverBox">
                    <Image
                      src={DownloadIcon}
                      alt=""
                      onClick={() => saveFileHandler(elem.imageUrl)}
                    />
                    <p>
                      <span>{elem.textPrompt}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : bucketImg && bucketImg.length <= 0 ? (
          <div className="container text-center" style={{ marginTop: "200px" }}>
            <div className="row">
              <div className="col">No Data Found...</div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className="loadContainer">
        <button className="loadMore btn btn-primary" onClick={loadMore}>
          LoadMore
        </button>
      </div>
    </>
  );
};

export default UserGallery;
