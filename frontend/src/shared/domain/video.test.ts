import { videoPlatform } from "./video";

test.each([
  ["https://www.youtube.com/watch?v=abc", "YouTube"],
  ["https://m.youtube.com/watch?v=abc", "YouTube"],
  ["https://youtu.be/abc", "YouTube"],
  ["HTTPS://CLIPS.TWITCH.TV/abc", "Twitch"],
  ["https://drive.google.com/file/d/abc/view", "Google Drive"],
  ["https://www.medal.tv/clips/abc", "medal.tv"],
  ["https://notyoutube.com/abc", "notyoutube.com"],
  ["https://youtube.com@example.com/abc", "example.com"],
  ["https://example.com/?u=youtube.com", "example.com"],
  ["https://%", ""],
])("videoPlatform(%s)", (url, platform) => expect(videoPlatform(url)).toBe(platform));
