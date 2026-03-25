import argparse
import os
import utils
import answer

def generate_text(filename):
    # Create header with authorization along with content-type
    header = {
        'authorization': "660c30a0ec7d4fb68325b8823c144729",
        'content-type': 'application/json'
    }

    # Upload the audio file to AssemblyAI
    upload_url = utils.upload_file(filename, header)

    # Request a transcription
    transcript_response = utils.request_transcript(upload_url, header)

    # Create a polling endpoint that will let us check when the transcription is complete
    polling_endpoint = utils.make_polling_endpoint(transcript_response)

    # Wait until the transcription is complete
    utils.wait_for_completion(polling_endpoint, header)

    # Request the paragraphs of the transcript
    paragraphs = utils.get_paragraphs(polling_endpoint, header)
    print(paragraphs)
    
    question=""
    # Save and print transcript
    with open('transcript.txt', 'w') as f:
        for para in paragraphs:
            print(para['text'] + '\n')
            question=f"{question} {para['text']}"
            f.write(para['text'] + '\n')
    
    return answer.get_answer(question.lstrip())