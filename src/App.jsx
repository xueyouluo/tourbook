import React, { useEffect, useRef, useState } from "react";

const mapVideo = "/videos/kling_20260429_作品_基于输入图片生成一个_5785_0.mp4";
const santanyinyueVideo = "/videos/be3aa18104acc5c468e1620a636c3ademp4.mp4";
const sudichunxiaoVideo = "/videos/f216ab3a6a1a1c4ef0259b194ab022c2mp4.mp4";
const duanqiaocanxueVideo = "/videos/3731b9e1a8eed35ddee7ed230b6c4fe2mp4.mp4";
const huagangguanyuVideo = "/videos/花港观鱼.mp4";
const leifengxizhaoVideo = "/videos/雷峰夕照.mp4";

const ZOOM_DURATION = 860;

const spots = [
  {
    id: "sudi",
    name: "苏堤春晓",
    subtitle: "春天苏堤真美",
    type: "video",
    media: sudichunxiaoVideo,
    x: 14,
    y: 20,
    size: 23,
  },
  {
    id: "quyuan",
    name: "曲院风荷",
    subtitle: "荷香满池塘",
    type: "image",
    media: "/cards/quyuanfenghe.png",
    x: 86,
    y: 21,
    size: 23,
  },
  {
    id: "pinghu",
    name: "平湖秋月",
    subtitle: "秋夜月正圆",
    type: "image",
    media: "/cards/pinghuqiuyue.png",
    x: 23,
    y: 38,
    size: 23,
  },
  {
    id: "duanqiao",
    name: "断桥残雪",
    subtitle: "冬雪断桥美",
    type: "video",
    media: duanqiaocanxueVideo,
    x: 70,
    y: 39,
    size: 23,
  },
  {
    id: "liulang",
    name: "柳浪闻莺",
    subtitle: "柳间黄莺鸣",
    type: "image",
    media: "/cards/liulangwenying.png",
    x: 23,
    y: 53,
    size: 23,
  },
  {
    id: "huagang",
    name: "花港观鱼",
    subtitle: "鱼儿水中游",
    type: "video",
    media: huagangguanyuVideo,
    x: 15,
    y: 79,
    size: 24,
  },
  {
    id: "leifeng",
    name: "雷峰夕照",
    subtitle: "夕阳照古塔",
    type: "video",
    media: leifengxizhaoVideo,
    x: 84,
    y: 61,
    size: 24,
  },
  {
    id: "shuangfeng",
    name: "双峰插云",
    subtitle: "双峰入云端",
    type: "image",
    media: "/cards/shuangfengchayun.png",
    x: 86,
    y: 78,
    size: 24,
  },
  {
    id: "nanping",
    name: "南屏晚钟",
    subtitle: "晚钟声悠扬",
    type: "image",
    media: "/cards/nanpingwanzhong.png",
    x: 50,
    y: 88,
    size: 23,
  },
  {
    id: "santan",
    name: "三潭印月",
    subtitle: "三塔映明月",
    type: "video",
    media: santanyinyueVideo,
    x: 43,
    y: 64,
    size: 25,
  },
];

function App() {
  const [currentSpot, setCurrentSpot] = useState(null);
  const [zoomTransition, setZoomTransition] = useState(null);
  const videoRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const isMap = currentSpot === null;
  const activeMedia = currentSpot?.media ?? mapVideo;
  const isVideo = isMap || currentSpot?.type === "video";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Mobile browsers may wait for a user gesture before playing with sound.
      });
    }
  }, [activeMedia]);

  useEffect(() => {
    return () => window.clearTimeout(transitionTimerRef.current);
  }, []);

  function openSpot(spot) {
    if (zoomTransition) return;

    window.clearTimeout(transitionTimerRef.current);
    setZoomTransition({ x: spot.x, y: spot.y });
    transitionTimerRef.current = window.setTimeout(() => {
      setCurrentSpot(spot);
    }, ZOOM_DURATION * 0.58);

    window.setTimeout(() => {
      setZoomTransition(null);
    }, ZOOM_DURATION);
  }

  function backToMap() {
    if (zoomTransition) return;

    window.clearTimeout(transitionTimerRef.current);
    setZoomTransition({ x: 12, y: 8 });
    transitionTimerRef.current = window.setTimeout(() => {
      setCurrentSpot(null);
    }, ZOOM_DURATION * 0.48);

    window.setTimeout(() => {
      setZoomTransition(null);
    }, ZOOM_DURATION);
  }

  return (
    <main className="app-shell">
      <section
        className={["phone-stage", zoomTransition ? "is-zoom-transitioning" : ""].join(" ")}
        style={
          zoomTransition
            ? {
                "--zoom-x": `${zoomTransition.x}%`,
                "--zoom-y": `${zoomTransition.y}%`,
              }
            : undefined
        }
        aria-label="西湖交互导览"
      >
        {isVideo ? (
          <video
            className="media-backdrop"
            src={activeMedia}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        ) : (
          <img className="media-backdrop" src={activeMedia} alt="" aria-hidden="true" />
        )}

        {isVideo ? (
          <video
            ref={videoRef}
            className="tour-media"
            src={activeMedia}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        ) : (
          <img className="tour-media" src={activeMedia} alt={`${currentSpot.name}景点介绍`} />
        )}

        {isMap ? (
          <div className="hotspot-layer" aria-label="点击景点进入介绍">
            {spots.map((spot) => (
              <button
                className="hotspot"
                key={spot.id}
                style={{
                  "--x": `${spot.x}%`,
                  "--y": `${spot.y}%`,
                  "--size": `${spot.size}%`,
                }}
                type="button"
                onClick={() => openSpot(spot)}
                aria-label={`打开${spot.name}介绍`}
              >
                <span className="hotspot-label">
                  <strong>{spot.name}</strong>
                  <small>{spot.subtitle}</small>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="detail-chrome">
            <button className="back-button" type="button" onClick={backToMap} aria-label="返回地图">
              返回地图
            </button>
          </div>
        )}

        {zoomTransition ? <div className="zoom-vignette" aria-hidden="true" /> : null}
      </section>
    </main>
  );
}

export default App;
