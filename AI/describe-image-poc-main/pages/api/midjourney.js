export default async function handler(req, res) {
    if (req.method === 'POST') {
      // Process a POST request
      res.status(200).json({ message: 'Hello from Next.js!' })
    } else {
      // Handle any other HTTP method
    }
  }