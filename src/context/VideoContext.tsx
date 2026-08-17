import {
  createContext,
  useContext,
  useRef,
  useState,
  ReactNode,
} from "react";

type VideoContextType = {
  video: File | null;
  setVideo: (video: File | null) => void;

  videoRef: React.RefObject<HTMLVideoElement | null>;

  currentTime: number;
  setCurrentTime: (time: number) => void;

  duration: number;
  setDuration: (duration: number) => void;

  trimStart: number;
  setTrimStart: (time: number) => void;

  trimEnd: number;
  setTrimEnd: (time: number) => void;
};

const VideoContext = createContext<VideoContextType | undefined>(
  undefined
);

export function VideoProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [video, setVideo] = useState<File | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [trimStart, setTrimStart] = useState(0);

  const [trimEnd, setTrimEnd] = useState(0);

  return (
    <VideoContext.Provider
      value={{
        video,
        setVideo,

        videoRef,

        currentTime,
        setCurrentTime,

        duration,
        setDuration,

        trimStart,
        setTrimStart,

        trimEnd,
        setTrimEnd,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
}

export function useVideo() {
  const context = useContext(VideoContext);

  if (!context) {
    throw new Error(
      "useVideo must be used inside VideoProvider"
    );
  }

  return context;
}