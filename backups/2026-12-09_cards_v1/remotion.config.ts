import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
// Large source (1.2 GB) — give the decoder more cache.
Config.setOffthreadVideoCacheSizeInBytes(2 * 1024 * 1024 * 1024);
