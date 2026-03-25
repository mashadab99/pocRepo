import openai from "../../src/utils/utils";

export default async function handler(req, res) {
  const { prompt, size } = JSON.parse(req.body);
  const response = await openai.createImage({
    prompt,
    n: 1,
    size: size,
  });
  res.status(200).json({
    imageData: response.data.data[0].url,
  });
}
