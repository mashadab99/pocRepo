import { Midjourney } from "midjourney";
import { ResponseError } from "../../src/components/interfaces";
export const config = {
  runtime: "edge",
};

const handler = async (req: Request) => {
  const { prompt } = await req.json();

  console.log("imagine.handler", prompt);
  const client = new Midjourney({
    ServerId: <string>process.env.SERVER_ID,
    ChannelId: <string>process.env.CHANNEL_ID,
    SalaiToken: <string>process.env.SALAI_TOKEN,
    HuggingFaceToken: <string>process.env.HUGGINGFACE_TOKEN,
    Debug: true,
    Ws: process.env.WS === "true",
  });
  await client.init();
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    start(controller) {
      console.log("imagine.start", prompt);
      client
        .Imagine(prompt, (uri: string, progress: string) => {
          console.log("imagine.loading", uri);
          controller.enqueue(encoder.encode(JSON.stringify({ uri, progress })));
        })
        .then((msg) => {
          fetch(
            "https://document-upload.turbineproject.in/document-upload-core/v1/upload/textImage",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                requestImageUrl: msg?.uri,
                textPrompt: msg?.content,
                imageType: "SPLIT4",
                imageSource: "MIDJOURNEY",
                worker:"worker11"
              }),
            }
          ).then((res) => {
            return res.json();
          });
          controller.enqueue(encoder.encode(JSON.stringify(msg)));
          client.Close();
          controller.close();
        })
        .catch((err: ResponseError) => {
          console.log("imagine.error", err);
          client.Close();
          controller.close();
        });
    },
  });
  return new Response(readable, {});
};
export default handler;
