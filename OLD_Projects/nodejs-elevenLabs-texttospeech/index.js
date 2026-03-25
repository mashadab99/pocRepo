const express = require('express')
const axios = require('axios')

const app = express()

app.set('view engine', 'ejs')
app.set('views', 'views')

app.use(express.urlencoded({ extended: false }))

app.get('/', (req, res) => {
	res.render('index.ejs')
})

app.post('/form-submit', (req, res) => {
	const headers = {
		"accept":"audio/mpeg",
		"xi-api-key":"72d5090df2ff84d75d1f1899bd370976",
		"Content-Type": "application/json"
	};
	axios
		.post('https://api.elevenlabs.io/v1/text-to-speech/AZnzlk1XvdvUeBnXmlld', {
			text: "I love You",
    		model_id: "eleven_monolingual_v1",
			voice_settings:{
				stability: 0.5,
				similarity_boost: 0.5
			}
		},{headers: headers})
		.then(() => {			
			console.log(res);
			res.send('Form submitted!')
		})
		.catch(() => {
			res.send('Form submission failed!')
		})
})

app.listen(3000, () => {
	console.log('Example app listening on port 3000!')
})
