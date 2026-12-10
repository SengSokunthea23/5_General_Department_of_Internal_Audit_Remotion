import { Config } from "@remotion/cli/config";

// Frames are captured as JPEG; quality 100 keeps Khmer text and graphic edges sharp
// (Remotion's default is 80, which softens text before H.264 encoding).
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(100);
Config.setCodec("h264");
// Quality / size is set per render in package.json:
//   render        → fixed bitrate ≈ 8.8 Mbit/s + x264 "slow" (≈ 500 MB for 7:35)
//   render:preview→ half size, CRF 28
// (no setCrf here: CRF and a fixed bitrate cannot be combined; Remotion's H.264 default is CRF 18)
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
// Large source (≈4 GB) — give the decoder more cache.
Config.setOffthreadVideoCacheSizeInBytes(2 * 1024 * 1024 * 1024);
